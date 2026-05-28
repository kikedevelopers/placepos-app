import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCustomer, CustomerPayload, updateCustomer } from '@/api/requests/customers'
import { CUSTOMER_KEYS } from '@/modules/Customers/constants/queryKeys'

export const useCustomerMutations = () => {
    const queryClient = useQueryClient()

    const invalidate = () => {
        queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.list })
        queryClient.invalidateQueries({ queryKey: CUSTOMER_KEYS.analytics })
    }

    const create = useMutation({
        mutationFn: (payload: CustomerPayload) => createCustomer(payload),
        onSuccess: invalidate
    })

    const update = useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: CustomerPayload }) =>
            updateCustomer(id, payload),
        onSuccess: invalidate
    })

    return { create, update }
}
