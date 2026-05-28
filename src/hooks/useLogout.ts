import { useRouter } from 'expo-router'
import { handleSessionExpired } from '@/api/session'

export const useLogout = () => {
    const router = useRouter()

    return async () => {
        await handleSessionExpired()
        router.replace('/(auth)/login')
    }
}
