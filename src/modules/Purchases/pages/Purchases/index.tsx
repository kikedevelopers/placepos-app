import { useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { CalendarDays, ShoppingBag, Wallet } from 'lucide-react-native'
import { Purchase } from '@/api/requests/purchases'
import { FilterChips, ScreenState, SearchField, StatTile } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { getErrorMessage } from '@/utils/errors'
import { formatCompactCurrency } from '@/utils/numbers'
import { PurchaseCard } from './components/PurchaseCard'
import { usePurchases } from './hooks/usePurchases'

type ScopeFilter = 'pending' | 'all'
type DateFilter = 'all' | 'today' | '7d' | 'month'

const SCOPE_OPTIONS: readonly { id: ScopeFilter; label: string }[] = [
    { id: 'pending', label: 'Con saldo' },
    { id: 'all', label: 'Todas' }
]
const DATE_OPTIONS: readonly { id: DateFilter; label: string }[] = [
    { id: 'all', label: 'Todo' },
    { id: 'today', label: 'Hoy' },
    { id: '7d', label: '7 días' },
    { id: 'month', label: 'Este mes' }
]

const cutoffFor = (preset: DateFilter): number => {
    const d = new Date()
    if (preset === 'today') {
        d.setHours(0, 0, 0, 0)
        return d.getTime()
    }
    if (preset === '7d') {
        d.setDate(d.getDate() - 7)
        return d.getTime()
    }
    if (preset === 'month') {
        d.setDate(1)
        d.setHours(0, 0, 0, 0)
        return d.getTime()
    }
    return 0
}

const Purchases = () => {
    const { columns, contentMaxWidth } = useResponsive()
    const [scope, setScope] = useState<ScopeFilter>('pending')
    const [datePreset, setDatePreset] = useState<DateFilter>('all')
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search, 250)

    const { data, isLoading, isError, error } = usePurchases(scope === 'all')

    const filtered = useMemo(() => {
        const list = data ?? []
        const cutoff = cutoffFor(datePreset)
        const q = debounced.trim().toLowerCase()
        return list.filter((p) => {
            if (new Date(p.created_at).getTime() < cutoff) return false
            if (!q) return true
            return (
                p.supplier_name.toLowerCase().includes(q) ||
                p.purchase_number.toLowerCase().includes(q) ||
                (p.created_by ?? '').toLowerCase().includes(q)
            )
        })
    }, [data, datePreset, debounced])

    const stats = useMemo(() => {
        const total = filtered.reduce((acc, p) => acc + p.total, 0)
        const balance = filtered.reduce((acc, p) => acc + (p.credit?.balance ?? 0), 0)
        return { count: filtered.length, total, balance }
    }, [filtered])

    const listData = useMemo<(Purchase | null)[]>(() => {
        if (columns > 1 && filtered.length % 2 === 1) return [...filtered, null]
        return filtered
    }, [filtered, columns])

    const header = (
        <View className="gap-4 pb-3">
            <View className="gap-3">
                <FilterChips options={SCOPE_OPTIONS} value={scope} onChange={setScope} />
                <FilterChips options={DATE_OPTIONS} value={datePreset} onChange={setDatePreset} />
                <SearchField
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Buscar por proveedor o nº de compra"
                />
            </View>

            {data ? (
                <View className="flex-row gap-3">
                    <StatTile
                        icon={ShoppingBag}
                        label="Compras"
                        value={String(stats.count)}
                        bg="hsla(158, 64%, 38%, 0.12)"
                        fg="hsl(158, 64%, 38%)"
                    />
                    <StatTile
                        icon={CalendarDays}
                        label="Total comprado"
                        value={formatCompactCurrency(stats.total)}
                        bg="hsla(217, 91%, 50%, 0.12)"
                        fg="hsl(217, 91%, 50%)"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Saldo"
                        value={formatCompactCurrency(stats.balance)}
                        bg="hsla(32, 95%, 44%, 0.14)"
                        fg="hsl(32, 95%, 44%)"
                    />
                </View>
            ) : null}

            {isLoading ? <ScreenState kind="loading" /> : null}
            {isError ? <ScreenState kind="error" message={getErrorMessage(error)} /> : null}
            {!isLoading && !isError && data && filtered.length === 0 ? (
                <ScreenState kind="empty" message="No hay compras para los filtros aplicados." />
            ) : null}
        </View>
    )

    return (
        <FlatList
            key={columns}
            data={listData}
            numColumns={columns}
            columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
            keyExtractor={(item, index) => (item ? String(item.id) : `spacer-${index}`)}
            renderItem={({ item }) => {
                if (!item) return <View className="flex-1" />
                const card = <PurchaseCard purchase={item} />
                return columns > 1 ? <View className="flex-1">{card}</View> : card
            }}
            ListHeaderComponent={header}
            contentContainerClassName="px-5 pt-4 pb-8 gap-3"
            contentContainerStyle={
                contentMaxWidth
                    ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' }
                    : undefined
            }
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
        />
    )
}

export default Purchases
