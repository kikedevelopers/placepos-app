import { useQuery } from '@tanstack/react-query'
import { getBreakEvenProgress } from '@/api/requests/dashboard'
import { QUERY_KEYS } from '@/modules/Home/constants/queryKeys'

export type GoalTone = 'danger' | 'warning' | 'success'

export type BreakEvenDerived = {
    monthRange: string
    progressPct: number
    progressLabel: string
    tone: GoalTone
    isReached: boolean
    surplus: number
    deficit: number
    dayTone: GoalTone
    dayProgressPct: number
    dayDeficit: number
    daySurplus: number
    dayIsReached: boolean
}

const resolveTone = (progress: number): GoalTone => {
    if (progress >= 1) return 'success'
    if (progress >= 0.4) return 'warning'
    return 'danger'
}

const formatRange = (from: string, to: string): string => {
    const fmt = (iso: string, withYear: boolean) =>
        new Intl.DateTimeFormat('es-CO', {
            day: 'numeric',
            month: 'short',
            ...(withYear ? { year: 'numeric' } : {})
        }).format(new Date(iso))
    return `${fmt(from, false)} – ${fmt(to, true)}`
}

export const useBreakEvenProgress = (date?: string) => {
    const query = useQuery({
        queryKey: [...QUERY_KEYS.breakEven, date ?? 'today'],
        queryFn: () => getBreakEvenProgress(date),
        // Se detiene el polling si la última carga falló (no reintentar 4xx en bucle).
        refetchInterval: (q) => (q.state.status === 'error' ? false : 60_000)
    })

    const data = query.data
    const derived: BreakEvenDerived | null =
        data && data.configured
            ? {
                  monthRange: formatRange(data.monthFrom, data.monthTo),
                  progressPct: data.monthProgress * 100,
                  progressLabel: `${(data.monthProgress * 100).toFixed(1)}%`,
                  tone: resolveTone(data.monthProgress),
                  isReached: data.monthProgress >= 1,
                  surplus: Math.max(0, data.monthRealProfit - data.breakEvenAmount),
                  deficit: Math.max(0, data.breakEvenAmount - data.monthRealProfit),
                  dayTone: resolveTone(data.dayProgress),
                  dayProgressPct: data.dayProgress * 100,
                  dayDeficit: Math.max(0, data.dailyTarget - data.dayRealProfit),
                  daySurplus: Math.max(0, data.dayRealProfit - data.dailyTarget),
                  dayIsReached: data.dayProgress >= 1
              }
            : null

    return {
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        data,
        derived
    }
}
