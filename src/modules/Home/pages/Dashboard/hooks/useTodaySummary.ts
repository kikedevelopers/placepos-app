import { useQuery } from '@tanstack/react-query'
import { getTodaySummary } from '@/api/requests/dashboard'
import { QUERY_KEYS } from '@/modules/Home/constants/queryKeys'

export const useTodaySummary = () =>
    useQuery({
        queryKey: QUERY_KEYS.today,
        queryFn: getTodaySummary,
        // Polla cada 60s, pero se detiene si la última carga falló (403 sin rol,
        // 402 suscripción, etc.) para no repetir un error que no se resolverá solo.
        refetchInterval: (query) => (query.state.status === 'error' ? false : 60_000)
    })
