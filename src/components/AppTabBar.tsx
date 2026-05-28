import { Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import { Href, usePathname, useRouter } from 'expo-router'
import { BarChart3, Boxes, Home, LucideIcon, Receipt, ShoppingCart } from 'lucide-react-native'

type Tab = {
    route: Href
    match: string
    label: string
    icon: LucideIcon
}

// El POS va resaltado en el centro; los demás son pestañas normales (2 a cada lado).
const LEFT_TABS: Tab[] = [
    { route: '/', match: '/', label: 'Inicio', icon: Home },
    { route: '/reportes', match: '/reportes', label: 'Reportes', icon: BarChart3 }
]
const RIGHT_TABS: Tab[] = [
    { route: '/inventario', match: '/inventario', label: 'Inventario', icon: Boxes },
    { route: '/gastos', match: '/gastos', label: 'Gastos', icon: Receipt }
]

const ACTIVE = 'hsl(217, 91%, 50%)'
const INACTIVE = 'hsl(215, 16%, 47%)'

const TabItem = ({ tab, active, onPress }: { tab: Tab; active: boolean; onPress: () => void }) => {
    const Icon = tab.icon
    const color = active ? ACTIVE : INACTIVE
    return (
        <Pressable onPress={onPress} className="flex-1 items-center active:opacity-70">
            <View
                className="px-5 py-1 rounded-full"
                style={active ? { backgroundColor: 'hsla(217, 91%, 50%, 0.12)' } : undefined}
            >
                <Icon size={20} color={color} strokeWidth={active ? 2.4 : 2} />
            </View>
            <Text className="text-[10px] font-medium mt-1" style={{ color }}>
                {tab.label}
            </Text>
        </Pressable>
    )
}

const PosButton = ({ active, onPress }: { active: boolean; onPress: () => void }) => (
    <Pressable onPress={onPress} className="flex-1 items-center active:opacity-90">
        <View
            style={{
                // Se eleva dentro del paddingTop del bar (no sobresale del
                // contenedor) para que Android no lo recorte.
                marginTop: -26,
                borderRadius: 999,
                shadowColor: 'hsl(217, 91%, 50%)',
                shadowOpacity: active ? 0.45 : 0.3,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 8
            }}
        >
            <LinearGradient
                colors={['hsl(213, 94%, 60%)', 'hsl(221, 83%, 45%)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 4,
                    borderColor: 'hsl(0, 0%, 100%)'
                }}
            >
                <ShoppingCart size={24} color="white" strokeWidth={2.2} />
            </LinearGradient>
        </View>
        <Text
            className="text-[10px] font-semibold mt-1"
            style={{ color: active ? ACTIVE : INACTIVE }}
        >
            POS
        </Text>
    </Pressable>
)

export const AppTabBar = () => {
    const insets = useSafeAreaInsets()
    const pathname = usePathname()
    const router = useRouter()

    const go = (route: Href) => router.replace(route)

    return (
        <View
            style={{
                paddingTop: 28,
                paddingBottom: Math.max(insets.bottom, 10),
                overflow: 'visible',
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.06,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: -4 },
                elevation: 8
            }}
            className="flex-row items-start bg-card border-t border-border/70"
        >
            {LEFT_TABS.map((tab) => (
                <TabItem
                    key={tab.match}
                    tab={tab}
                    active={pathname === tab.match}
                    onPress={() => go(tab.route)}
                />
            ))}
            <PosButton active={pathname === '/pos'} onPress={() => go('/pos')} />
            {RIGHT_TABS.map((tab) => (
                <TabItem
                    key={tab.match}
                    tab={tab}
                    active={pathname === tab.match}
                    onPress={() => go(tab.route)}
                />
            ))}
        </View>
    )
}
