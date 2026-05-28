import { useQuery } from '@tanstack/react-query'
import { getSale, getSales } from '@/api/requests/sales'

export const useDailySales = () =>
    useQuery({
        queryKey: ['sales', 'today'],
        queryFn: () => getSales(),
        refetchInterval: (q) => (q.state.status === 'error' ? false : 10_000)
    })

export const useSale = (id: number | null) =>
    useQuery({
        queryKey: ['sales', 'detail', id],
        queryFn: () => getSale(id as number),
        enabled: id != null
    })
