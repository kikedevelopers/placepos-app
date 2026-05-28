import { useProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/store/useAuthStore'

const MANAGER_ROLES = ['owner', 'manager', 'superadmin']

/**
 * Rol del usuario y si puede gestionar (crear/editar). Mientras el rol es
 * desconocido (cold start antes de cargar el perfil) `canManage` es `true`
 * para no ocultar acciones al caso común (owner); al cargar el perfil se ajusta.
 */
export const useUserRole = () => {
    const { data } = useProfile()
    const storeRole = useAuthStore((s) => s.user?.type)
    const role = data?.payload?.user_profile?.type ?? storeRole ?? null
    return { role, canManage: role === null ? true : MANAGER_ROLES.includes(role) }
}
