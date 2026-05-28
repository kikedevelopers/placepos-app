import { useState } from 'react'
import { FlatList, View } from 'react-native'
import { Clock, DollarSign, Receipt, TrendingUp } from 'lucide-react-native'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useSalesReport } from '../hooks/useSalesReport'
import { DateRangeChips, RangePreset, rangeForPreset } from '../components/DateRangeChips'
import { SearchField } from '../components/SearchField'
import { ReportStatCard } from '../components/ReportStatCard'
import { ReportState } from '../components/ReportState'
import { SaleTicketCard } from '../components/SaleTicketCard'

export const SalesReportView = () => {
    const [preset, setPreset] = useState<RangePreset>('today')
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search)

    const range = rangeForPreset(preset)
    const { data, isLoading, isError, error } = useSalesReport({
        ...range,
        search: debounced || undefined
    })

    const summary = data?.summary
    const tickets = data?.tickets ?? []

    const header = (
        <View className="gap-4 pb-3">
            <View className="gap-3">
                <DateRangeChips value={preset} onChange={setPreset} />
                <SearchField
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Buscar por cliente o nº de factura"
                />
            </View>

            {summary ? (
                <View className="gap-3">
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={Receipt}
                            tint="success"
                            label="Ventas registradas"
                            value={String(summary.total_sales_count)}
                            description={
                                summary.total_notes_count
                                    ? `${summary.total_notes_count} nota(s) de ajuste`
                                    : 'Sin notas de ajuste'
                            }
                        />
                        <ReportStatCard
                            icon={DollarSign}
                            tint="primary"
                            label="Ingresos totales"
                            value={formatCurrency(summary.total_revenue)}
                            description="Consolidado"
                        />
                    </View>
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={Clock}
                            tint="warning"
                            label="Pedidos pendientes"
                            value={String(summary.total_orders_count)}
                            description="Sin cobrar"
                        />
                        <ReportStatCard
                            icon={TrendingUp}
                            tint="violet"
                            label="Ganancia"
                            value={formatCurrency(summary.total_profit)}
                            description={`Margen: ${summary.average_margin.toFixed(1)}%`}
                        />
                    </View>
                </View>
            ) : null}

            {isLoading ? <ReportState kind="loading" /> : null}
            {isError ? <ReportState kind="error" message={getErrorMessage(error)} /> : null}
            {data && tickets.length === 0 ? (
                <ReportState kind="empty" message="No hay ventas en el periodo seleccionado." />
            ) : null}
        </View>
    )

    return (
        <FlatList
            data={tickets}
            keyExtractor={(ticket) => `${ticket.rowType}-${ticket.id}`}
            renderItem={({ item }) => <SaleTicketCard ticket={item} />}
            ListHeaderComponent={header}
            contentContainerClassName="px-5 pt-3 pb-8 gap-3"
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        />
    )
}
