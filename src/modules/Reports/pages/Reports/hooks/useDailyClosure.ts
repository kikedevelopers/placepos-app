import { useQuery } from '@tanstack/react-query'
import { getDailyClosure } from '@/api/requests/reports'

export const useDailyClosure = (date: string) =>
    useQuery({
        queryKey: ['reports', 'daily-closure', date],
        queryFn: () => getDailyClosure(date)
    })
