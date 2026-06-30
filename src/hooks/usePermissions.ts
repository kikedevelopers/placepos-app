import { useMemo } from 'react'
import { useProfile } from '@/hooks/useProfile'
import { buildPermissions, type ResolvedPermissions } from '@/lib/permissions'
import { useAuthStore } from '@/store/useAuthStore'

/**
 * Permisos efectivos del usuario actual. Lee `user_profile.permissions` del
 * perfil (con fallback al `type` del store mientras el perfil carga, igual que
 * `useUserRole`) y los resuelve con la lógica canónica de placepos.
 *
 * Expone `can(key)`, `isAdmin`, `userType` y todos los booleanos `canAccessX`
 * (incluidos los del tab bar: Dashboard, POS, Inventory, Expenses, SalesReport).
 */
export const usePermissions = (): ResolvedPermissions => {
    const { data } = useProfile()
    const storeType = useAuthStore((s) => s.user?.type)

    const profile = data?.payload?.user_profile
    const type = profile?.type ?? storeType ?? null
    const permissions = profile?.permissions

    return useMemo(
        () => buildPermissions(type ? { type, permissions } : null),
        [type, permissions]
    )
}
