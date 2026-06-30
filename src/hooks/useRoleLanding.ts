import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'expo-router'
import { usePermissions } from '@/hooks/usePermissions'

/**
 * Landing por rol tras la entrada inicial a la app: un empleado no-owner debe
 * caer directamente en Reportes (/reportes, informe de Ventas) en lugar de
 * Inicio. owner/superadmin se quedan en su landing por defecto.
 *
 * Idempotente: sólo actúa una vez (al resolverse el perfil) y sólo si el
 * usuario sigue en la entrada inicial ('/'), para no secuestrar navegaciones
 * posteriores ni deep links. Como el layout de la app permanece montado entre
 * navegaciones de pestañas, el redirect no se repite.
 */
export const useRoleLanding = () => {
    const router = useRouter()
    const pathname = usePathname()
    const { userType } = usePermissions()
    const handledRef = useRef(false)

    useEffect(() => {
        if (handledRef.current) return
        // Esperamos a que el perfil resuelva el tipo antes de decidir.
        if (!userType) return

        handledRef.current = true

        // Paridad con el desktop (useEmployeeRedirect) y la PWA: el empleado
        // entra al informe de Ventas. owner/superadmin quedan en su landing.
        if (userType === 'employee' && pathname === '/') {
            router.replace('/reportes')
        }
    }, [userType, pathname, router])
}
