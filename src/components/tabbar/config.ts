import { Href } from 'expo-router'
import { BarChart3, Boxes, Home, LucideIcon, Receipt, ShoppingCart } from 'lucide-react-native'

export type Tab = {
    route: Href
    match: string
    label: string
    icon: LucideIcon
}

// El POS va resaltado en el centro; los demás son pestañas normales (2 a cada lado).
export const LEFT_TABS: Tab[] = [
    { route: '/', match: '/', label: 'Inicio', icon: Home },
    { route: '/reportes', match: '/reportes', label: 'Reportes', icon: BarChart3 }
]
export const RIGHT_TABS: Tab[] = [
    { route: '/inventario', match: '/inventario', label: 'Inventario', icon: Boxes },
    { route: '/gastos', match: '/gastos', label: 'Gastos', icon: Receipt }
]
export const POS_TAB: Tab = { route: '/pos', match: '/pos', label: 'POS', icon: ShoppingCart }

export const ACTIVE = 'hsl(217, 91%, 50%)'
export const INACTIVE = 'hsl(215, 16%, 47%)'

// Alto del cuerpo de la barra flotante (sin contar el inset inferior ni el
// botón del POS que sobresale). Lo usa el layout para reservar espacio bajo el
// contenido y evitar que la barra flotante tape las pantallas.
export const GLASS_BAR_HEIGHT = 64
