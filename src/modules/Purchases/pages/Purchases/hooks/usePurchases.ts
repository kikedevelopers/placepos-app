import { useQuery } from '@tanstack/react-query'
import { getPurchases } from '@/api/requests/purchases'

export const usePurchases = (showAll: boolean) =>
    useQuery({
        queryKey: ['purchases', 'list', showAll],
        queryFn: () => getPurchases(showAll)
    })
