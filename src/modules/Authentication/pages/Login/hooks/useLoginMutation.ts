import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'expo-router'
import { login } from '@/api/requests/authentication'
import { setAuthToken } from '@/api/secure-store'
import { useAuthStore } from '@/store/useAuthStore'

export const useLoginMutation = () => {
    const router = useRouter()
    const setToken = useAuthStore((s) => s.setToken)
    const setUser = useAuthStore((s) => s.setUser)

    return useMutation({
        mutationFn: login,
        onSuccess: async (data) => {
            const accessToken = data?.payload?.access_token
            if (!accessToken) return
            await setAuthToken(accessToken)
            setToken(accessToken)
            if (data.payload?.user) setUser(data.payload.user)
            router.replace('/(app)')
        }
    })
}
