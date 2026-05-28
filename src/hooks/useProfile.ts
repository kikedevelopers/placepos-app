import { useQuery } from '@tanstack/react-query'
import { getProfile } from '@/api/requests/authentication'

export const PROFILE_QUERY_KEY = ['auth', 'profile'] as const

export const useProfile = () =>
    useQuery({
        queryKey: PROFILE_QUERY_KEY,
        queryFn: getProfile
    })
