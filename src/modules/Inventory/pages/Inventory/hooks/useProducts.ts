import { useQuery } from '@tanstack/react-query'
import { getProducts } from '@/api/requests/products'
import { PRODUCT_KEYS } from '@/modules/Inventory/constants/queryKeys'

export const useProducts = () =>
    useQuery({
        queryKey: PRODUCT_KEYS.list,
        queryFn: () => getProducts()
    })
