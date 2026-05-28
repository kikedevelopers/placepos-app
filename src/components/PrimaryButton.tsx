import { ActivityIndicator, Platform, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import * as Haptics from 'expo-haptics'
import { LucideIcon } from 'lucide-react-native'
import { PressableScale } from './PressableScale'

const GRADIENT = ['hsl(213, 94%, 58%)', 'hsl(217, 91%, 50%)', 'hsl(221, 83%, 45%)'] as const

type PrimaryButtonProps = {
    label: string
    onPress: () => void
    loading?: boolean
    disabled?: boolean
    icon?: LucideIcon
}

export const PrimaryButton = ({
    label,
    onPress,
    loading = false,
    disabled = false,
    icon: Icon
}: PrimaryButtonProps) => {
    const blocked = loading || disabled

    const handlePress = () => {
        if (blocked) return
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        onPress()
    }

    return (
        <PressableScale onPress={handlePress} disabled={blocked} style={{ borderRadius: 14 }}>
            <View
                style={{
                    borderRadius: 14,
                    shadowColor: 'hsl(217, 91%, 50%)',
                    shadowOpacity: 0.35,
                    shadowRadius: 16,
                    shadowOffset: { width: 0, height: 8 },
                    elevation: 6
                }}
            >
                <View style={{ borderRadius: 14, overflow: 'hidden', opacity: blocked ? 0.7 : 1 }}>
                    <LinearGradient
                        colors={GRADIENT}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            height: 52,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" size="small" />
                        ) : Icon ? (
                            <Icon size={18} color="white" strokeWidth={2.4} />
                        ) : null}
                        <Text
                            className="text-primary-foreground text-base font-semibold ml-2"
                            style={{ letterSpacing: 0.2 }}
                        >
                            {label}
                        </Text>
                    </LinearGradient>
                </View>
            </View>
        </PressableScale>
    )
}
