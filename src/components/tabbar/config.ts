import { Href } from 'expo-router'
import { BarChart3, Boxes, Home, LucideIcon, Receipt, ShoppingCart } from 'lucide-react-native'
import { filterByPermission, type PermissionKey } from '@/lib/permissions'

export type Tab = {
    route: Href
    match: string
    label: string
    icon: LucideIcon
    permission: PermissionKey
}

// El POS va resaltado en el centro; los demás son pestañas normales (2 a cada lado).
export const LEFT_TABS: Tab[] = [
    { route: '/', match: '/', label: 'Inicio', icon: Home, permission: 'canAccessDashboard' },
    {
        route: '/reportes',
        match: '/reportes',
        label: 'Reportes',
        icon: BarChart3,
        permission: 'canAccessSalesReport'
    }
]
export const RIGHT_TABS: Tab[] = [
    {
        route: '/inventario',
        match: '/inventario',
        label: 'Inventario',
        icon: Boxes,
        permission: 'canAccessInventory'
    },
    {
        route: '/gastos',
        match: '/gastos',
        label: 'Gastos',
        icon: Receipt,
        permission: 'canAccessExpenses'
    }
]
export const POS_TAB: Tab = {
    route: '/pos',
    match: '/pos',
    label: 'POS',
    icon: ShoppingCart,
    permission: 'canAccessPOS'
}

// Orden canónico de las pestañas normales (sin el POS) para repartirlas a
// izquierda/derecha tras filtrar por permiso.
const ORDERED_TABS: Tab[] = [...LEFT_TABS, ...RIGHT_TABS]

export type TabLayout = {
    left: Tab[]
    right: Tab[]
    showPos: boolean
}

/**
 * Calcula la distribución del tab bar para los permisos del usuario actual:
 * oculta las pestañas sin permiso y reacomoda las visibles repartiéndolas a
 * ambos lados del botón del POS (que sólo aparece con `canAccessPOS`). Pura
 * para poder testearla sin renderizar. owner/superadmin ven todas porque su
 * `can` siempre devuelve true.
 */
export const buildTabLayout = (can: (key: PermissionKey) => boolean): TabLayout => {
    const visible = filterByPermission(ORDERED_TABS, can)
    const showPos = can('canAccessPOS')

    // Sin POS no hay hueco central: todas las visibles van en una sola fila.
    if (!showPos) return { left: visible, right: [], showPos }

    const half = Math.ceil(visible.length / 2)
    return { left: visible.slice(0, half), right: visible.slice(half), showPos }
}

export const ACTIVE = 'hsl(217, 91%, 50%)'
export const INACTIVE = 'hsl(215, 16%, 47%)'

// Alto del cuerpo de la barra flotante (sin contar el inset inferior ni el
// botón del POS que sobresale). Lo usa el layout para reservar espacio bajo el
// contenido y evitar que la barra flotante tape las pantallas.
export const GLASS_BAR_HEIGHT = 64
