import { useEffect } from 'react'
import Animated, {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withDelay,
    withTiming
} from 'react-native-reanimated'

type StaggerFadeInProps = {
    index?: number
    delayStep?: number
    children: React.ReactNode
    translateY?: number
    className?: string
}

const EMIL_EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

export const StaggerFadeIn = ({
    index = 0,
    delayStep = 60,
    children,
    translateY = 8,
    className
}: StaggerFadeInProps) => {
    const reducedMotion = useReducedMotion()
    const opacity = useSharedValue(reducedMotion ? 1 : 0)
    const offset = useSharedValue(reducedMotion ? 0 : translateY)

    useEffect(() => {
        if (reducedMotion) return
        const delay = index * delayStep
        opacity.value = withDelay(delay, withTiming(1, { duration: 360, easing: EMIL_EASE_OUT }))
        offset.value = withDelay(delay, withTiming(0, { duration: 360, easing: EMIL_EASE_OUT }))
    }, [index, delayStep, reducedMotion, opacity, offset])

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ translateY: offset.value }]
    }))

    return (
        <Animated.View style={animatedStyle} className={className}>
            {children}
        </Animated.View>
    )
}
