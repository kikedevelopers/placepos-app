import api from '@/api/config'
import { ApiPayload } from '@/api/requests/dashboard/types'
import { SaleDetail, SaleListItem, SalesListParams } from './types'

export const getSales = async (params: SalesListParams = {}): Promise<SaleListItem[]> => {
    const response = await api.get<ApiPayload<SaleListItem[]>>('/sales', { params })
    return response.data.payload
}

export const getSale = async (id: number): Promise<SaleDetail> => {
    const response = await api.get<ApiPayload<SaleDetail>>(`/sales/${id}`)
    return response.data.payload
}

export * from './types'
