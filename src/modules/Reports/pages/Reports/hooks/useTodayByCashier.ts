import { useQuery } from '@tanstack/react-query'
import { getTodayByCashier } from '@/api/requests/dashboard'

export const useTodayByCashier = (date: string) =>
    useQuery({
        queryKey: ['reports', 'cashiers', date],
        queryFn: () => getTodayByCashier(date)
    })
