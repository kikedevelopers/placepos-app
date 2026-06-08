import { useState } from 'react'
import { FlatList, View } from 'react-native'
import { CheckCircle2, Clock, CreditCard as CreditCardIcon, Wallet } from 'lucide-react-native'
import { CreditStatus } from '@/api/requests/reports'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useCreditsReport } from '../hooks/useCreditsReport'
import { FilterChips, SearchField } from '@/components'
import { rangeForPreset } from '../components/DateRangeChips'
import { ReportStatCard } from '../components/ReportStatCard'
import { ReportState } from '../components/ReportState'
import { CreditCard } from '../components/CreditCard'

type StatusFilter = 'ALL' | CreditStatus
type RangeFilter = 'all' | 'today' | '7d' | 'month'

const STATUS_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
    { id: 'ALL', label: 'Todos' },
    { id: 'PENDING', label: 'Pendiente' },
    { id: 'PARTIALLY_PAID', label: 'Parcial' },
    { id: 'PAID', label: 'Pagado' }
]

// En créditos el rango es opcional (default "Todo"), igual que placepos.
const RANGE_OPTIONS: readonly { id: RangeFilter; label: string }[] = [
    { id: 'all', label: 'Todo' },
    { id: 'today', label: 'Hoy' },
    { id: '7d', label: '7 días' },
    { id: 'month', label: 'Este mes' }
]

export const CreditsReportView = () => {
    const [status, setStatus] = useState<StatusFilter>('ALL')
    const [range, setRange] = useState<RangeFilter>('all')
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search)

    const dates = range === 'all' ? {} : rangeForPreset(range)
    const { data, isLoading, isError, error } = useCreditsReport({
        ...dates,
        status: status === 'ALL' ? undefined : status,
        search: debounced || undefined
    })

    const summary = data?.summary
    const credits = data?.credits ?? []

    const header = (
        <View className="gap-4 pb-3">
            <View className="gap-3">
                <FilterChips options={RANGE_OPTIONS} value={range} onChange={setRange} />
                <FilterChips options={STATUS_OPTIONS} value={status} onChange={setStatus} />
                <SearchField
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Buscar por cliente o nº de ticket"
                />
            </View>

            {summary ? (
                <View className="gap-3">
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={CreditCardIcon}
                            tint="primary"
                            label="Total créditos"
                            value={String(summary.total_credits_count)}
                            description={`${summary.pending_count} pend · ${summary.partial_count} parcial`}
                        />
                        <ReportStatCard
                            icon={Wallet}
                            tint="warning"
                            label="Monto total"
                            value={formatCurrency(summary.total_amount)}
                            description="Suma de créditos"
                        />
                    </View>
                    <View className="flex-row gap-3">
                        <ReportStatCard
                            icon={CheckCircle2}
                            tint="success"
                            label="Total abonado"
                            value={formatCurrency(summary.total_paid)}
                            description={`${summary.paid_count} pagado(s)`}
                        />
                        <ReportStatCard
                            icon={Clock}
                            tint="destructive"
                            label="Saldo pendiente"
                            value={formatCurrency(summary.total_balance)}
                            description="Por cobrar"
                        />
                    </View>
                </View>
            ) : null}

            {isLoading ? <ReportState kind="loading" /> : null}
            {isError ? <ReportState kind="error" message={getErrorMessage(error)} /> : null}
            {data && credits.length === 0 ? (
                <ReportState kind="empty" message="No hay créditos para el filtro seleccionado." />
            ) : null}
        </View>
    )

    return (
        <FlatList
            data={credits}
            keyExtractor={(credit) => String(credit.id)}
            renderItem={({ item }) => <CreditCard credit={item} />}
            ListHeaderComponent={header}
            contentContainerClassName="px-5 pt-3 pb-8 gap-3"
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        />
    )
}
