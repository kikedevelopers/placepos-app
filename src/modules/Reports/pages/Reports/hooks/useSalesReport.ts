import { useQuery } from '@tanstack/react-query'
import { getSalesReport, SalesReportParams } from '@/api/requests/reports'

export const useSalesReport = (params: SalesReportParams) =>
    useQuery({
        queryKey: ['reports', 'sales', params],
        queryFn: () => getSalesReport(params)
    })
