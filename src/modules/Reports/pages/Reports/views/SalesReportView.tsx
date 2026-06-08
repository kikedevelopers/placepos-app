import { useState } from 'react'
import { FlatList, Pressable, Text, View } from 'react-native'
import { Clock, DollarSign, Eye, EyeOff, Receipt, TrendingUp } from 'lucide-react-native'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useSalesReport } from '../hooks/useSalesReport'
import { FilterChips, SearchField } from '@/components'
import { DateRangeChips, RangePreset, rangeForPreset } from '../components/DateRangeChips'
import { ReportStatCard } from '../components/ReportStatCard'
import { ReportState } from '../components/ReportState'
import { SaleTicketCard } from '../components/SaleTicketCard'

type TypeFilter = 'ALL' | 'SALE' | 'ORDER'
type DocFilter =
    | 'ALL'
    | 'ACTIVE_ONLY'
    | 'WITH_ADJUSTMENTS'
    | 'PARTIAL_VOID'
    | 'FULL_VOID'
    | 'DEBIT_NOTES'
    | 'VOIDED_ONLY'

const TYPE_OPTIONS: readonly { id: TypeFilter; label: string }[] = [
    { id: 'ALL', label: 'Todos' },
    { id: 'SALE', label: 'Ventas' },
    { id: 'ORDER', label: 'Pedidos' }
]

const DOC_OPTIONS: readonly { id: DocFilter; label: string }[] = [
    { id: 'ALL', label: 'Todos' },
    { id: 'ACTIVE_ONLY', label: 'Solo activos' },
    { id: 'WITH_ADJUSTMENTS', label: 'Con ajustes' },
    { id: 'PARTIAL_VOID', label: 'Anulación parcial' },
    { id: 'FULL_VOID', label: 'Anulación total' },
    { id: 'DEBIT_NOTES', label: 'Notas débito' },
    { id: 'VOIDED_ONLY', label: 'Eliminados' }
]

const FilterLabel = ({ children }: { children: string }) => (
    <Text className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {children}
    </Text>
)

const ToggleChip = ({
    active,
    label,
    onPress
}: {
    active: boolean
    label: string
    onPress: () => void
}) => (
    <Pressable onPress={onPress} className="active:opacity-80 self-start">
        <View
            className={`flex-row items-center gap-1.5 rounded-full px-3.5 py-1.5 border ${active ? 'border-transparent' : 'border-border bg-card'}`}
            style={active ? { backgroundColor: 'hsl(217, 91%, 50%)' } : undefined}
        >
            {active ? <Eye size={13} color="white" /> : <EyeOff size={13} color="hsl(215, 16%, 47%)" />}
            <Text className={`text-xs font-semibold ${active ? 'text-white' : 'text-muted-foreground'}`}>
                {label}
            </Text>
        </View>
    </Pressable>
)

export const SalesReportView = () => {
    const [preset, setPreset] = useState<RangePreset>('today')
    const [search, setSearch] = useState('')
    const [type, setType] = useState<TypeFilter>('ALL')
    const [docFilter, setDocFilter] = useState<DocFilter>('ALL')
    const [showDeleted, setShowDeleted] = useState(false)
    const debounced = useDebouncedValue(search)

    const range = rangeForPreset(preset)
    const { data, isLoading, isError, error } = useSalesReport({
        ...range,
        search: debounced || undefined,
        ticketTypes: type === 'ALL' ? undefined : [type],
        noteFilter: docFilter === 'ALL' ? undefined : docFilter,
        showDeleted: showDeleted || undefined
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

            <View className="gap-2">
                <FilterLabel>Tipo</FilterLabel>
                <FilterChips options={TYPE_OPTIONS} value={type} onChange={setType} />
            </View>

            <View className="gap-2">
                <FilterLabel>Documentos</FilterLabel>
                <FilterChips options={DOC_OPTIONS} value={docFilter} onChange={setDocFilter} />
                <ToggleChip
                    active={showDeleted}
                    label="Mostrar eliminados"
                    onPress={() => setShowDeleted((v) => !v)}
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
