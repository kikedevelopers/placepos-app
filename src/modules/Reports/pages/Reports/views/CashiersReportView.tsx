import { ScrollView, View } from 'react-native'
import { Banknote, PiggyBank, TrendingUp, Users } from 'lucide-react-native'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { todayISO } from '@/utils/dates'
import { useTodayByCashier } from '../hooks/useTodayByCashier'
import { ReportStatCard } from '../components/ReportStatCard'
import { ReportState } from '../components/ReportState'
import { CashierCard } from '../components/CashierCard'

export const CashiersReportView = () => {
    const { data, isLoading, isError, error } = useTodayByCashier(todayISO())
    const totals = data?.totals

    return (
        <ScrollView
            contentContainerClassName="px-5 pt-3 pb-8 gap-4"
            showsVerticalScrollIndicator={false}
        >
            {data && totals ? (
                <View className="gap-3">
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={Users}
                            tint="primary"
                            label="Cajeros activos"
                            value={String(data.cashiers.length)}
                            description={`${totals.salesCount} ventas`}
                        />
                        <ReportStatCard
                            icon={Banknote}
                            tint="success"
                            label="Total recaudado"
                            value={formatCurrency(totals.totalCollected)}
                            description="Todos los cajeros"
                        />
                    </View>
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={TrendingUp}
                            tint="violet"
                            label="Ganancia"
                            value={formatCurrency(totals.profit)}
                            description={`${totals.margin.toFixed(1)}% margen`}
                        />
                        <ReportStatCard
                            icon={PiggyBank}
                            tint="info"
                            label="Excedente"
                            value={formatCurrency(totals.surplus)}
                            description="Reinversión"
                        />
                    </View>
                </View>
            ) : null}

            {isLoading ? <ReportState kind="loading" /> : null}
            {isError ? <ReportState kind="error" message={getErrorMessage(error)} /> : null}
            {data && data.cashiers.length === 0 ? (
                <ReportState kind="empty" message="No hay ventas por cajero hoy." />
            ) : null}

            {data && data.cashiers.length > 0 ? (
                <View className="gap-3">
                    {data.cashiers.map((cashier, i) => (
                        <CashierCard key={cashier.userId} cashier={cashier} rank={i + 1} />
                    ))}
                </View>
            ) : null}
        </ScrollView>
    )
}
