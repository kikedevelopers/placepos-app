import type { UserProfile } from '@/api/requests/authentication/types'

export type UserType = 'employee' | 'owner' | 'superadmin'

/**
 * Catálogo de las 22 keys de permiso gestionables (espejo del catálogo de
 * pos_api / placepos). El gating del tab bar usa sólo un subconjunto, pero se
 * resuelven todas para que cualquier pantalla futura pueda consultar `can(key)`.
 */
export type PermissionKey =
    | 'canAccessDashboard'
    | 'canAccessCustomers'
    | 'canAccessInventory'
    | 'canAccessPackaging'
    | 'canAccessCategories'
    | 'canAccessCarriers'
    | 'canAccessSalesReport'
    | 'canAccessCreditsReport'
    | 'canAccessComparativeReport'
    | 'canAccessDailyClosureReport'
    | 'canAccessCashierReport'
    | 'canAccessClientsReport'
    | 'canViewAllSales'
    | 'canAccessBanks'
    | 'canAccessWallets'
    | 'canAccessExpenses'
    | 'canAccessFixedExpenses'
    | 'canAccessEmployees'
    | 'canAccessSuppliers'
    | 'canAccessSettings'
    | 'canAccessPOS'
    | 'canAccessPurchase'

export type Permissions = Record<PermissionKey, boolean>

export interface ResolvedPermissions extends Permissions {
    userType: UserType | null
    isAdmin: boolean
    /** Comprobación genérica de una key arbitraria (`isAdmin || granted.has(key)`). */
    can: (key: PermissionKey) => boolean
}

const ALL_PERMISSION_KEYS: PermissionKey[] = [
    'canAccessDashboard',
    'canAccessCustomers',
    'canAccessInventory',
    'canAccessPackaging',
    'canAccessCategories',
    'canAccessCarriers',
    'canAccessSalesReport',
    'canAccessCreditsReport',
    'canAccessComparativeReport',
    'canAccessDailyClosureReport',
    'canAccessCashierReport',
    'canAccessClientsReport',
    'canViewAllSales',
    'canAccessBanks',
    'canAccessWallets',
    'canAccessExpenses',
    'canAccessFixedExpenses',
    'canAccessEmployees',
    'canAccessSuppliers',
    'canAccessSettings',
    'canAccessPOS',
    'canAccessPurchase'
]

/**
 * Construye el objeto de permisos a partir del array de keys efectivas que el
 * backend entrega en `user_profile.permissions`. Es una función pura (sin
 * dependencias de React) para poder testearla sin montar el hook ni el store.
 *
 * Espejo de `buildPermissions` del cliente Electron placepos:
 * - `userType = user_profile.type`
 * - `isAdmin = userType === 'owner' || 'superadmin'`
 * - `granted = new Set(user_profile.permissions ?? [])`
 * - `can(key) = isAdmin || granted.has(key)`
 *
 * owner/superadmin tienen acceso total por robustez aunque el backend ya les
 * envíe las 22 keys: el flag `isAdmin` nunca depende del array.
 */
export const buildPermissions = (
    userProfile: Pick<UserProfile, 'type' | 'permissions'> | null
): ResolvedPermissions => {
    const userType = (userProfile?.type as UserType) || null
    const isAdmin = userType === 'owner' || userType === 'superadmin'

    const granted = new Set(userProfile?.permissions ?? [])
    const can = (key: PermissionKey): boolean => isAdmin || granted.has(key)

    const resolved = {} as Permissions
    for (const key of ALL_PERMISSION_KEYS) resolved[key] = can(key)

    return { ...resolved, userType, isAdmin, can }
}

/**
 * Filtra una lista de elementos que declaran una `permission`, dejando sólo
 * los permitidos según `can`. Pura y genérica para poder reutilizarla tanto en
 * la barra clásica como en la Liquid Glass y testearla aisladamente.
 */
export const filterByPermission = <T extends { permission: PermissionKey }>(
    items: T[],
    can: (key: PermissionKey) => boolean
): T[] => items.filter((item) => can(item.permission))
