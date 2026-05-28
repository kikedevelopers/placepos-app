import api from '@/api/config'
import {
    BreakEvenProgress,
    GetBreakEvenProgressResponse,
    GetTodaySummaryResponse,
    TodaySummary
} from './types'

export const getTodaySummary = async (): Promise<TodaySummary> => {
    const response = await api.get<GetTodaySummaryResponse>('/dashboard/today')
    return response.data.payload
}

export const getBreakEvenProgress = async (date?: string): Promise<BreakEvenProgress> => {
    const response = await api.get<GetBreakEvenProgressResponse>('/dashboard/break-even-progress', {
        params: date ? { date } : undefined
    })
    return response.data.payload
}

export * from './types'
