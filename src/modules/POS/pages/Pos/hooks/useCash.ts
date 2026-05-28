import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    closeCash,
    CloseCashPayload,
    getCashSummary,
    getTransferDestinations
} from '@/api/requests/cash'

export const useCashSummary = () =>
    useQuery({ queryKey: ['pos', 'cash-summary'], queryFn: getCashSummary })

export const useTransferDestinations = () =>
    useQuery({ queryKey: ['pos', 'transfer-destinations'], queryFn: getTransferDestinations })

export const useCloseCash = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ payload, idempotencyKey }: { payload: CloseCashPayload; idempotencyKey: string }) =>
            closeCash(payload, idempotencyKey),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pos', 'cash-summary'] })
    })
}
