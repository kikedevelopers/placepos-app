import { useQuery } from '@tanstack/react-query'
import { getCustomerAnalytics, getCustomers } from '@/api/requests/customers'
import { CUSTOMER_KEYS } from '@/modules/Customers/constants/queryKeys'

export const useCustomers = () =>
    useQuery({
        queryKey: CUSTOMER_KEYS.list,
        queryFn: () => getCustomers()
    })

export const useCustomerAnalytics = () =>
    useQuery({
        queryKey: CUSTOMER_KEYS.analytics,
        queryFn: getCustomerAnalytics
    })
