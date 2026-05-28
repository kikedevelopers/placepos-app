import { forwardRef } from 'react'
import { Pressable, PressableProps, StyleProp, View, ViewStyle } from 'react-native'
import Animated, {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming
} from 'react-native-reanimated'

type PressableScaleProps = PressableProps & {
    scaleTo?: number
    containerStyle?: StyleProp<ViewStyle>
    children: React.ReactNode
}

const EMIL_EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

export const PressableScale = forwardRef<View, PressableScaleProps>(function PressableScale(
    { scaleTo = 0.97, containerStyle, children, onPressIn, onPressOut, disabled, ...rest },
    ref
) {
    const reducedMotion = useReducedMotion()
    const scale = useSharedValue(1)

    const handlePressIn: PressableProps['onPressIn'] = (event) => {
        if (!reducedMotion && !disabled) {
            scale.value = withTiming(scaleTo, { duration: 120, easing: EMIL_EASE_OUT })
        }
        onPressIn?.(event)
    }

    const handlePressOut: PressableProps['onPressOut'] = (event) => {
        if (!reducedMotion && !disabled) {
            scale.value = withTiming(1, { duration: 160, easing: EMIL_EASE_OUT })
        }
        onPressOut?.(event)
    }

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }))

    return (
        <Animated.View style={[containerStyle, animatedStyle]}>
            <Pressable
                ref={ref}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled}
                {...rest}
            >
                {children}
            </Pressable>
        </Animated.View>
    )
})
