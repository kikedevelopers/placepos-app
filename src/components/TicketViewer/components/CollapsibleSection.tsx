import { ReactNode, useEffect, useState } from 'react'
import { LayoutChangeEvent, Pressable, Text, View } from 'react-native'
import Animated, {
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming
} from 'react-native-reanimated'
import { ChevronDown, LucideIcon } from 'lucide-react-native'

const EASE = Easing.bezier(0.23, 1, 0.32, 1)

type CollapsibleSectionProps = {
    title: string
    subtitle?: string
    icon: LucideIcon
    iconColor: string
    iconBg: string
    trailing?: ReactNode
    defaultOpen?: boolean
    children: ReactNode
}

/**
 * Accordion equivalente al CollapsibleSection de placepos, adaptado a RN.
 * El cuerpo se mide con onLayout y su altura se anima con Reanimated (la
 * técnica web de grid-rows no existe en RN). Respeta reduced-motion.
 */
export const CollapsibleSection = ({
    title,
    subtitle,
    icon: Icon,
    iconColor,
    iconBg,
    trailing,
    defaultOpen = false,
    children
}: CollapsibleSectionProps) => {
    const reducedMotion = useReducedMotion()
    const [open, setOpen] = useState(defaultOpen)
    const [contentHeight, setContentHeight] = useState(0)
    const progress = useSharedValue(defaultOpen ? 1 : 0)

    useEffect(() => {
        progress.value = reducedMotion
            ? open
                ? 1
                : 0
            : withTiming(open ? 1 : 0, { duration: 240, easing: EASE })
    }, [open, reducedMotion, progress])

    const bodyStyle = useAnimatedStyle(() => ({
        height: progress.value * contentHeight,
        opacity: progress.value
    }))

    const chevronStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${progress.value * 180}deg` }]
    }))

    const onContentLayout = (e: LayoutChangeEvent) => {
        const h = e.nativeEvent.layout.height
        if (h > 0 && h !== contentHeight) setContentHeight(h)
    }

    return (
        <View className="bg-card rounded-2xl border border-border overflow-hidden">
            <Pressable
                onPress={() => setOpen((v) => !v)}
                accessibilityRole="button"
                accessibilityState={{ expanded: open }}
                className="flex-row items-center gap-3 px-4 py-3 active:opacity-70"
            >
                <View
                    className="h-9 w-9 rounded-xl items-center justify-center"
                    style={{ backgroundColor: iconBg }}
                >
                    <Icon size={17} color={iconColor} strokeWidth={2.2} />
                </View>

                <View className="flex-1 min-w-0">
                    <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                        {title}
                    </Text>
                    {subtitle ? (
                        <Text className="text-muted-foreground text-xs" numberOfLines={1}>
                            {subtitle}
                        </Text>
                    ) : null}
                </View>

                {trailing}

                <Animated.View style={chevronStyle}>
                    <ChevronDown size={18} color="hsl(215, 16%, 55%)" strokeWidth={2.2} />
                </Animated.View>
            </Pressable>

            <Animated.View style={[{ overflow: 'hidden' }, bodyStyle]}>
                <View
                    onLayout={onContentLayout}
                    className="px-4 pb-4 pt-1 border-t border-border/50"
                >
                    {children}
                </View>
            </Animated.View>
        </View>
    )
}
