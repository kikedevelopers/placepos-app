import { useQuery } from '@tanstack/react-query'
import { CreditsReportParams, getCreditsReport } from '@/api/requests/reports'

export const useCreditsReport = (params: CreditsReportParams) =>
    useQuery({
        queryKey: ['reports', 'credits', params],
        queryFn: () => getCreditsReport(params)
    })
