import { View } from 'react-native'
import { Banknote, PiggyBank, TrendingUp, Wallet } from 'lucide-react-native'
import { DailyClosure } from '@/api/requests/reports'
import { TodaySummary } from '@/api/requests/dashboard'
import { formatCurrency } from '@/utils/numbers'
import { ReportStatCard } from './ReportStatCard'

export const DcHeroKpis = ({ dc, today }: { dc: DailyClosure; today?: TodaySummary }) => {
    const totalCollected =
        today?.totalCollected ??
        dc.cashSalesTotal + dc.consignacionesVentas + dc.creditsBreakdown.abonosTotal
    const realProfit = today?.realProfit ?? dc.profit - dc.expensesTotal
    const surplus = today?.surplus ?? totalCollected - dc.profit

    return (
        <View className="gap-3">
            <View className="flex-row gap-3">
                <ReportStatCard
                    icon={Banknote}
                    tint="primary"
                    label="Total recaudado"
                    value={formatCurrency(totalCollected)}
                    description="Ventas + cartera"
                />
                <ReportStatCard
                    icon={TrendingUp}
                    tint="success"
                    label="Ganancia real"
                    value={formatCurrency(realProfit)}
                    description="Ganancia − gastos"
                />
            </View>
            <View className="flex-row gap-3">
                <ReportStatCard
                    icon={PiggyBank}
                    tint="info"
                    label="Excedente"
                    value={formatCurrency(surplus)}
                    description="Reinversión"
                />
                <ReportStatCard
                    icon={Wallet}
                    tint="warning"
                    label="Cartera pendiente"
                    value={formatCurrency(dc.totalPendingCredits.balance)}
                    description={`${dc.totalPendingCredits.count} créditos activos`}
                />
            </View>
        </View>
    )
}
