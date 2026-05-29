import { useQuery } from '@tanstack/react-query'
import { getSale } from '@/api/requests/sales'

/**
 * Detalle completo de una venta (líneas + pagos + crédito) para el
 * TicketViewer. Comparte el mismo queryKey que el hook del POS
 * (`['sales', 'detail', id]`) para reaprovechar la caché de React Query.
 */
export const useSaleDetail = (id: number | null) =>
    useQuery({
        queryKey: ['sales', 'detail', id],
        queryFn: () => getSale(id as number),
        enabled: id != null
    })
