import { View } from 'react-native'
import { Href, useRouter } from 'expo-router'
import { BarChart3, Boxes, ShoppingCart, Users } from 'lucide-react-native'
import { ActionTile } from './ActionTile'

const ACTIONS: { label: string; icon: typeof Users; route: Href }[] = [
    { label: 'Reportes', icon: BarChart3, route: '/reportes' },
    { label: 'Clientes', icon: Users, route: '/clientes' },
    { label: 'Inventario', icon: Boxes, route: '/inventario' },
    { label: 'Ventas', icon: ShoppingCart, route: '/ventas' }
]

export const QuickActions = () => {
    const router = useRouter()

    return (
        <View className="flex-row gap-3">
            {ACTIONS.map((action) => (
                <ActionTile
                    key={action.label}
                    icon={action.icon}
                    label={action.label}
                    onPress={() => router.push(action.route)}
                />
            ))}
        </View>
    )
}
