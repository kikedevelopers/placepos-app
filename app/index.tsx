import { Redirect } from 'expo-router'
import { useAuthStore } from '@/store/useAuthStore'

export default function Index() {
    // AuthGate solo renderiza los hijos tras hidratar el token, así que aquí el
    // valor ya es fiable: enrutamos a la zona correcta sin parpadeo login→app.
    const token = useAuthStore((s) => s.token)
    return <Redirect href={token ? '/(app)' : '/(auth)/login'} />
}
