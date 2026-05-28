import { useQuery } from '@tanstack/react-query'
import { getPosBanks, getPosCustomers, getPosItems } from '@/api/requests/pos'

export const usePosItems = () =>
    useQuery({ queryKey: ['pos', 'items'], queryFn: getPosItems, staleTime: 5 * 60_000 })

export const usePosCustomers = () =>
    useQuery({ queryKey: ['pos', 'customers'], queryFn: getPosCustomers, staleTime: 5 * 60_000 })

export const usePosBanks = () =>
    useQuery({ queryKey: ['pos', 'banks'], queryFn: getPosBanks, staleTime: 5 * 60_000 })
