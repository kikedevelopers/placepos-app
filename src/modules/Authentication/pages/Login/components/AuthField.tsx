import { useEffect, useState } from 'react'
import { Pressable, Text, TextInput, TextInputProps, View } from 'react-native'
import Animated, {
    Easing,
    interpolateColor,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming
} from 'react-native-reanimated'
import { Control, Controller } from 'react-hook-form'
import { AlertCircle, Eye, EyeOff, LucideIcon } from 'lucide-react-native'
import type { LoginFormData } from '../schemas/login.schema'

const EMIL_EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1)

const COLORS = {
    primary: 'hsl(217, 91%, 50%)',
    border: 'hsla(214, 32%, 89%, 0.9)',
    destructive: 'hsl(0, 84%, 55%)',
    muted: 'hsl(215, 16%, 55%)',
    placeholder: 'hsl(215, 16%, 62%)'
}

type AuthFieldProps = {
    control: Control<LoginFormData>
    name: keyof LoginFormData
    label: string
    placeholder: string
    icon: LucideIcon
    invalid?: boolean
    errorMessage?: string
    secure?: boolean
    autoComplete?: TextInputProps['autoComplete']
    onInteract?: () => void
}

export const AuthField = ({
    control,
    name,
    label,
    placeholder,
    icon: Icon,
    invalid = false,
    errorMessage,
    secure = false,
    autoComplete,
    onInteract
}: AuthFieldProps) => {
    const reducedMotion = useReducedMotion()
    const [focused, setFocused] = useState(false)
    const [reveal, setReveal] = useState(false)
    const focus = useSharedValue(0)
    const error = useSharedValue(invalid ? 1 : 0)

    const iconColor = invalid ? COLORS.destructive : focused ? COLORS.primary : COLORS.muted

    const driveFocus = (to: number) => {
        focus.value = reducedMotion ? to : withTiming(to, { duration: 180, easing: EMIL_EASE_OUT })
    }

    useEffect(() => {
        const to = invalid ? 1 : 0
        error.value = reducedMotion ? to : withTiming(to, { duration: 180, easing: EMIL_EASE_OUT })
    }, [invalid, reducedMotion, error])

    const borderStyle = useAnimatedStyle(() => {
        const focusColor = interpolateColor(focus.value, [0, 1], [COLORS.border, COLORS.primary])
        return {
            borderColor: interpolateColor(error.value, [0, 1], [focusColor, COLORS.destructive])
        }
    })

    const ringStyle = useAnimatedStyle(() => ({
        opacity: focus.value,
        borderColor: interpolateColor(error.value, [0, 1], [COLORS.primary, COLORS.destructive])
    }))

    return (
        <View>
            <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">
                {label}
            </Text>
            <View>
                <Animated.View
                    pointerEvents="none"
                    style={[
                        {
                            position: 'absolute',
                            top: -3,
                            left: -3,
                            right: -3,
                            bottom: -3,
                            borderRadius: 17,
                            borderWidth: 1.5
                        },
                        ringStyle
                    ]}
                />
                <Controller
                    control={control}
                    name={name}
                    render={({ field: { onChange, onBlur, value } }) => (
                        <Animated.View
                            style={[
                                {
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    height: 52,
                                    borderRadius: 14,
                                    borderWidth: 1.5,
                                    paddingHorizontal: 14,
                                    backgroundColor: 'hsla(0, 0%, 100%, 0.7)'
                                },
                                borderStyle
                            ]}
                        >
                            <Icon size={18} color={iconColor} strokeWidth={2} />
                            <TextInput
                                placeholder={placeholder}
                                placeholderTextColor={COLORS.placeholder}
                                autoCapitalize="none"
                                autoCorrect={false}
                                autoComplete={autoComplete}
                                secureTextEntry={secure && !reveal}
                                value={value}
                                selectionColor={COLORS.primary}
                                onFocus={() => {
                                    setFocused(true)
                                    driveFocus(1)
                                }}
                                onBlur={() => {
                                    setFocused(false)
                                    driveFocus(0)
                                    onBlur()
                                }}
                                onChangeText={(text) => {
                                    onInteract?.()
                                    onChange(text)
                                }}
                                className="flex-1 text-foreground text-base ml-3"
                                style={{ paddingVertical: 0 }}
                            />
                            {secure ? (
                                <Pressable
                                    onPress={() => setReveal((v) => !v)}
                                    hitSlop={14}
                                    className="ml-2 active:opacity-60"
                                >
                                    {reveal ? (
                                        <EyeOff size={18} color={COLORS.muted} />
                                    ) : (
                                        <Eye size={18} color={COLORS.muted} />
                                    )}
                                </Pressable>
                            ) : null}
                        </Animated.View>
                    )}
                />
            </View>
            {errorMessage ? (
                <View className="flex-row items-center gap-1.5 mt-2 ml-0.5">
                    <AlertCircle size={13} color={COLORS.destructive} />
                    <Text className="text-destructive text-xs">{errorMessage}</Text>
                </View>
            ) : null}
        </View>
    )
}
