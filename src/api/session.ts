import { queryClient } from '@/api/queryClient'
import { removeAuthToken } from '@/api/secure-store'
import { useAuthStore } from '@/store/useAuthStore'

/**
 * Cierre de sesión centralizado: limpia el token persistido (SecureStore), el
 * estado en memoria (que dispara la redirección de AuthGate) y la caché de
 * React Query (para no dejar datos del usuario anterior). Lo usan tanto el
 * interceptor 401 como el logout manual, evitando duplicar la lógica.
 */
export const handleSessionExpired = async (): Promise<void> => {
    await removeAuthToken()
    useAuthStore.getState().reset()
    queryClient.clear()
}
