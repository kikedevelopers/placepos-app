import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    createCategory,
    createPackaging,
    getCategories,
    getPackagings
} from '@/api/requests/catalog'
import { PRODUCT_KEYS } from '@/modules/Inventory/constants/queryKeys'

export const useCategories = () =>
    useQuery({ queryKey: PRODUCT_KEYS.categories, queryFn: getCategories })

export const usePackagings = () =>
    useQuery({ queryKey: PRODUCT_KEYS.packagings, queryFn: getPackagings })

export const useCreateCategory = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (name: string) => createCategory(name),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.categories })
    })
}

export const useCreatePackaging = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ name, value }: { name: string; value: number }) =>
            createPackaging(name, value),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: PRODUCT_KEYS.packagings })
    })
}
