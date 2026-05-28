import { useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { AlertTriangle, Boxes, Plus, Wallet } from 'lucide-react-native'
import { Product } from '@/api/requests/products'
import { PressableScale, ScreenState, SearchField, StatTile } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useUserRole } from '@/hooks/useUserRole'
import { getErrorMessage } from '@/utils/errors'
import { formatCompactCurrency } from '@/utils/numbers'
import { ProductCard } from './components/ProductCard'
import { ProductFormModal } from './components/ProductFormModal'
import { useProducts } from './hooks/useProducts'

const Inventory = () => {
    const { columns, contentMaxWidth } = useResponsive()
    const { canManage } = useUserRole()
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search, 250)

    const { data, isLoading, isError, error } = useProducts()

    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState<Product | null>(null)

    const filtered = useMemo(() => {
        const list = data ?? []
        const q = debounced.trim().toLowerCase()
        if (!q) return list
        return list.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                (p.sku_code ?? '').toLowerCase().includes(q) ||
                (p.bar_code ?? '').toLowerCase().includes(q)
        )
    }, [data, debounced])

    const stats = useMemo(() => {
        const list = data ?? []
        const valuation = list.reduce((acc, p) => acc + p.cost * p.stock, 0)
        const outOfStock = list.filter((p) => p.stock_display <= 0).length
        return { count: list.length, valuation, outOfStock }
    }, [data])

    const listData = useMemo<(Product | null)[]>(() => {
        if (columns > 1 && filtered.length % 2 === 1) return [...filtered, null]
        return filtered
    }, [filtered, columns])

    const openCreate = () => {
        setEditing(null)
        setFormOpen(true)
    }
    const openEdit = (product: Product) => {
        if (!canManage) return
        setEditing(product)
        setFormOpen(true)
    }

    const header = (
        <View className="gap-4 pb-3">
            <View className="flex-row gap-3">
                <View className="flex-1">
                    <SearchField
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Buscar por nombre, SKU o código de barras"
                    />
                </View>
                {canManage ? (
                    <PressableScale
                        onPress={openCreate}
                        className="w-11 h-11 rounded-xl bg-primary items-center justify-center"
                    >
                        <Plus size={22} color="white" strokeWidth={2.5} />
                    </PressableScale>
                ) : null}
            </View>

            {data ? (
                <View className="flex-row gap-3">
                    <StatTile
                        icon={Boxes}
                        label="Productos"
                        value={String(stats.count)}
                        bg="hsla(217, 91%, 50%, 0.12)"
                        fg="hsl(217, 91%, 50%)"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Valorización"
                        value={formatCompactCurrency(stats.valuation)}
                        bg="hsla(158, 64%, 38%, 0.12)"
                        fg="hsl(158, 64%, 38%)"
                    />
                    <StatTile
                        icon={AlertTriangle}
                        label="Sin existencias"
                        value={String(stats.outOfStock)}
                        bg="hsla(0, 84%, 55%, 0.12)"
                        fg="hsl(0, 84%, 55%)"
                    />
                </View>
            ) : null}

            {isLoading ? <ScreenState kind="loading" /> : null}
            {isError ? <ScreenState kind="error" message={getErrorMessage(error)} /> : null}
            {!isLoading && !isError && data && filtered.length === 0 ? (
                <ScreenState
                    kind="empty"
                    message={
                        search
                            ? 'Sin resultados para tu búsqueda.'
                            : 'Aún no hay productos. Crea el primero.'
                    }
                />
            ) : null}
        </View>
    )

    return (
        <View className="flex-1">
            <FlatList
                key={columns}
                data={listData}
                numColumns={columns}
                columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
                keyExtractor={(item, index) => (item ? String(item.id) : `spacer-${index}`)}
                renderItem={({ item }) => {
                    if (!item) return <View className="flex-1" />
                    const card = <ProductCard product={item} onPress={() => openEdit(item)} />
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

            <ProductFormModal
                visible={formOpen}
                product={editing}
                onClose={() => setFormOpen(false)}
            />
        </View>
    )
}

export default Inventory
