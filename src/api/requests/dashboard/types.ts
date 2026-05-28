// Paridad byte-por-byte con placepos (api/requests/dashboard/types.ts y
// break-even-progress/types.ts). El backend pos_api refleja ese mismo contrato.

export type TodaySummary = {
    date: string
    cashSales: number
    transferSales: number
    creditPaymentsCash: number
    creditPaymentsTransfer: number
    creditPaymentsTotal: number
    totalCollected: number
    profit: number
    surplus: number
    expenses: number
    realProfit: number
    salesCount: number
    newCredits: {
        count: number
        total: number
    }
    purchases: {
        count: number
        total: number
        paymentsCash: number
        paymentsTransfer: number
        paymentsTotal: number
        supplierDebt: number
    }
}

export type BreakEvenProgress = {
    configured: boolean
    breakEvenAmount: number
    breakEvenPeriodDays: number
    dailyTarget: number
    monthFrom: string
    monthTo: string
    monthRealProfit: number
    monthProgress: number
    dayRealProfit: number
    dayProgress: number
}

export type ApiPayload<T> = {
    success: boolean
    payload: T
    error?: string
}

export type GetTodaySummaryResponse = ApiPayload<TodaySummary>
export type GetBreakEvenProgressResponse = ApiPayload<BreakEvenProgress>
