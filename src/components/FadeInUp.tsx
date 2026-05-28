import { useEffect } from 'react'
import Animated, {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withDelay,
    withTiming
} from 'react-native-reanimated'

type FadeInUpProps = {
    index?: number
    delayStep?: number
    translateY?: number
    duration?: number
    className?: string
    children: React.ReactNode
}

const EMIL_EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

/**
 * Entrada reutilizable: fade + leve desplazamiento hacia arriba, con stagger
 * por `index`. Solo anima opacity/transform (UI thread) y respeta reduced-motion.
 */
export const FadeInUp = ({
    index = 0,
    delayStep = 60,
    translateY = 10,
    duration = 300,
    className,
    children
}: FadeInUpProps) => {
    const reducedMotion = useReducedMotion()
    const opacity = useSharedValue(reducedMotion ? 1 : 0)
    const offset = useSharedValue(reducedMotion ? 0 : translateY)

    useEffect(() => {
        if (reducedMotion) return
        const delay = index * delayStep
        opacity.value = withDelay(delay, withTiming(1, { duration, easing: EMIL_EASE_OUT }))
        offset.value = withDelay(delay, withTiming(0, { duration, easing: EMIL_EASE_OUT }))
    }, [index, delayStep, duration, reducedMotion, opacity, offset])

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
