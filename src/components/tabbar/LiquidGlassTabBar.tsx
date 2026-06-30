import { Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { GlassView } from 'expo-glass-effect'
import { LinearGradient } from 'expo-linear-gradient'
import { Href, usePathname, useRouter } from 'expo-router'
import { ShoppingCart } from 'lucide-react-native'
import { usePermissions } from '@/hooks/usePermissions'
import { ACTIVE, buildTabLayout, GLASS_BAR_HEIGHT, INACTIVE, Tab } from './config'

const GlassTabItem = ({
    tab,
    active,
    onPress
}: {
    tab: Tab
    active: boolean
    onPress: () => void
}) => {
    const Icon = tab.icon
    const color = active ? ACTIVE : INACTIVE
    return (
        <Pressable
            onPress={onPress}
            className="flex-1 items-center justify-center active:opacity-60"
            style={{ height: '100%' }}
        >
            <View
                className="px-4 py-1 rounded-full"
                style={active ? { backgroundColor: 'hsla(217, 91%, 50%, 0.14)' } : undefined}
            >
                <Icon size={22} color={color} strokeWidth={active ? 2.4 : 2} />
            </View>
            <Text className="text-[10px] font-medium mt-0.5" style={{ color }}>
                {tab.label}
            </Text>
        </Pressable>
    )
}

// Botón del POS que flota por encima del borde superior de la barra de cristal.
const FloatingPosButton = ({ active, onPress }: { active: boolean; onPress: () => void }) => (
    <View
        pointerEvents="box-none"
        style={{ position: 'absolute', top: -24, left: 0, right: 0, alignItems: 'center', zIndex: 10 }}
    >
        <Pressable onPress={onPress} className="active:opacity-90">
            <View
                style={{
                    borderRadius: 999,
                    shadowColor: 'hsl(217, 91%, 50%)',
                    shadowOpacity: active ? 0.5 : 0.35,
                    shadowRadius: 14,
                    shadowOffset: { width: 0, height: 8 }
                }}
            >
                <LinearGradient
                    colors={['hsl(213, 94%, 60%)', 'hsl(221, 83%, 45%)']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                        width: 58,
                        height: 58,
                        borderRadius: 999,
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: 4,
                        borderColor: 'hsl(0, 0%, 100%)'
                    }}
                >
                    <ShoppingCart size={25} color="white" strokeWidth={2.2} />
                </LinearGradient>
            </View>
        </Pressable>
    </View>
)

export const LiquidGlassTabBar = () => {
    const insets = useSafeAreaInsets()
    const pathname = usePathname()
    const router = useRouter()

    const { can } = usePermissions()
    const { left, right, showPos } = buildTabLayout(can)

    const go = (route: Href) => router.replace(route)
    const posActive = pathname === '/pos'

    return (
        <View
            pointerEvents="box-none"
            style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                paddingHorizontal: 16,
                paddingBottom: insets.bottom + 6
            }}
        >
            <View pointerEvents="box-none" style={{ position: 'relative' }}>
                {showPos && <FloatingPosButton active={posActive} onPress={() => go('/pos')} />}
                <GlassView
                    glassEffectStyle="regular"
                    isInteractive
                    colorScheme="light"
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        height: GLASS_BAR_HEIGHT,
                        borderRadius: GLASS_BAR_HEIGHT / 2,
                        overflow: 'hidden'
                    }}
                >
                    {left.map((tab) => (
                        <GlassTabItem
                            key={tab.match}
                            tab={tab}
                            active={pathname === tab.match}
                            onPress={() => go(tab.route)}
                        />
                    ))}
                    {/* Hueco central reservado para el botón flotante del POS. */}
                    {showPos && (
                        <Pressable
                            onPress={() => go('/pos')}
                            className="flex-1 items-center justify-end active:opacity-60"
                            style={{ height: '100%', paddingBottom: 6 }}
                        >
                            <Text
                                className="text-[10px] font-semibold"
                                style={{ color: posActive ? ACTIVE : INACTIVE }}
                            >
                                POS
                            </Text>
                        </Pressable>
                    )}
                    {right.map((tab) => (
                        <GlassTabItem
                            key={tab.match}
                            tab={tab}
                            active={pathname === tab.match}
                            onPress={() => go(tab.route)}
                        />
                    ))}
                </GlassView>
            </View>
        </View>
    )
}
