import { ActivityIndicator, Platform, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import * as Haptics from 'expo-haptics'
import { LogIn } from 'lucide-react-native'
import { PressableScale } from '@/components'

const BUTTON_GRADIENT = ['hsl(213, 94%, 58%)', 'hsl(217, 91%, 50%)', 'hsl(221, 83%, 45%)'] as const

type SubmitButtonProps = {
    loading: boolean
    label: string
    loadingLabel: string
    onPress: () => void
}

export const SubmitButton = ({ loading, label, loadingLabel, onPress }: SubmitButtonProps) => {
    const handlePress = () => {
        if (loading) return
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        }
        onPress()
    }

    return (
        <PressableScale onPress={handlePress} disabled={loading} style={{ borderRadius: 14 }}>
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
                <View
                    style={{ borderRadius: 14, overflow: 'hidden', opacity: loading ? 0.85 : 1 }}
                >
                    <LinearGradient
                        colors={BUTTON_GRADIENT}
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
                        ) : (
                            <LogIn size={18} color="white" strokeWidth={2.4} />
                        )}
                        <Text
                            className="text-primary-foreground text-base font-semibold ml-2.5"
                            style={{ letterSpacing: 0.2 }}
                        >
                            {loading ? loadingLabel : label}
                        </Text>
                    </LinearGradient>
                </View>
            </View>
        </PressableScale>
    )
}
