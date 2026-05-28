import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct, ProductPayload, updateProduct } from '@/api/requests/products'
import { PRODUCT_KEYS } from '@/modules/Inventory/constants/queryKeys'

export const useProductMutations = () => {
    const queryClient = useQueryClient()
    const invalidate = () => queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.list })

    const create = useMutation({
        mutationFn: (payload: ProductPayload) => createProduct(payload),
        onSuccess: invalidate
    })

    const update = useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: ProductPayload }) =>
            updateProduct(id, payload),
        onSuccess: invalidate
    })

    return { create, update }
}
