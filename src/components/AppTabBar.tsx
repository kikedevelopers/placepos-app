import { Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Href, usePathname, useRouter } from 'expo-router'
import { BarChart3, Boxes, Home, LucideIcon, ShoppingCart } from 'lucide-react-native'

type Tab = {
    route: Href
    match: string
    label: string
    icon: LucideIcon
}

const TABS: Tab[] = [
    { route: '/', match: '/', label: 'Inicio', icon: Home },
    { route: '/ventas', match: '/ventas', label: 'Ventas', icon: ShoppingCart },
    { route: '/inventario', match: '/inventario', label: 'Inventario', icon: Boxes },
    { route: '/reportes', match: '/reportes', label: 'Reportes', icon: BarChart3 }
]

const ACTIVE = 'hsl(217, 91%, 50%)'
const INACTIVE = 'hsl(215, 16%, 47%)'

export const AppTabBar = () => {
    const insets = useSafeAreaInsets()
    const pathname = usePathname()
    const router = useRouter()

    return (
        <View
            style={{
                paddingBottom: Math.max(insets.bottom, 10),
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.06,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: -4 },
                elevation: 8
            }}
            className="flex-row bg-card border-t border-border/70 pt-2"
        >
            {TABS.map((tab) => {
                const active = pathname === tab.match
                const Icon = tab.icon
                const color = active ? ACTIVE : INACTIVE

                return (
                    <Pressable
                        key={tab.match}
                        onPress={() => router.replace(tab.route)}
                        className="flex-1 items-center active:opacity-70"
                    >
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
            })}
        </View>
    )
}
