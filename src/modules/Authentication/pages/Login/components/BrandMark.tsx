import { StyleSheet, Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Store } from 'lucide-react-native'

const TILE_GRADIENT = ['hsl(213, 94%, 60%)', 'hsl(217, 91%, 50%)', 'hsl(221, 83%, 44%)'] as const

export const BrandMark = () => {
    return (
        <View className="items-center">
            <View className="mb-5">
                <View
                    pointerEvents="none"
                    style={{
                        position: 'absolute',
                        top: -12,
                        left: -12,
                        right: -12,
                        bottom: -12,
                        borderRadius: 999,
                        backgroundColor: 'hsla(217, 91%, 50%, 0.15)'
                    }}
                />
                <View
                    style={{
                        borderRadius: 22,
                        shadowColor: 'hsl(217, 91%, 50%)',
                        shadowOpacity: 0.4,
                        shadowRadius: 20,
                        shadowOffset: { width: 0, height: 10 },
                        elevation: 10
                    }}
                >
                    <View style={{ width: 76, height: 76, borderRadius: 22, overflow: 'hidden' }}>
                        <LinearGradient
                            colors={TILE_GRADIENT}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
                        >
                            <LinearGradient
                                colors={['hsla(0, 0%, 100%, 0.28)', 'hsla(0, 0%, 100%, 0)']}
                                style={[StyleSheet.absoluteFill, { height: 38 }]}
                                pointerEvents="none"
                            />
                            <Store size={34} color="white" strokeWidth={2} />
                        </LinearGradient>
                    </View>
                </View>
            </View>

            <Text className="text-foreground text-2xl font-bold" style={{ letterSpacing: -0.5 }}>
                Bienvenido de nuevo
            </Text>
            <Text className="text-muted-foreground text-sm mt-1.5">
                Inicia sesión para continuar
            </Text>
        </View>
    )
}
