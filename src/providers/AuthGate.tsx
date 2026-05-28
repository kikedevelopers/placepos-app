import { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { useRouter, useSegments } from 'expo-router'
import { getAuthToken } from '@/api/secure-store'
import { useAuthStore } from '@/store/useAuthStore'

type AuthGateProps = {
    children: React.ReactNode
}

export const AuthGate = ({ children }: AuthGateProps) => {
    const router = useRouter()
    const segments = useSegments()
    const token = useAuthStore((s) => s.token)
    const isHydrated = useAuthStore((s) => s.isHydrated)
    const setToken = useAuthStore((s) => s.setToken)
    const setHydrated = useAuthStore((s) => s.setHydrated)

    useEffect(() => {
        const hydrate = async () => {
            const stored = await getAuthToken()
            setToken(stored)
            setHydrated(true)
        }
        hydrate()
    }, [setToken, setHydrated])

    useEffect(() => {
        if (!isHydrated) return

        const first = segments[0]
        const inAuthGroup = first === '(auth)'

        if (!token && !inAuthGroup) {
            router.replace('/(auth)/login')
        } else if (token && inAuthGroup) {
            router.replace('/(app)')
        }
    }, [isHydrated, token, segments, router])

    if (!isHydrated) {
        return (
            <View className="flex-1 items-center justify-center bg-background">
                <ActivityIndicator />
            </View>
        )
    }

    return <>{children}</>
}
