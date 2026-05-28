import { useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { Plus, UserPlus, Users } from 'lucide-react-native'
import { Customer } from '@/api/requests/customers'
import { PressableScale, ScreenState, SearchField, StatTile } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { useUserRole } from '@/hooks/useUserRole'
import { getErrorMessage } from '@/utils/errors'
import { CustomerCard } from './components/CustomerCard'
import { CustomerFormModal } from './components/CustomerFormModal'
import { useCustomerAnalytics, useCustomers } from './hooks/useCustomers'

const Customers = () => {
    const { columns, contentMaxWidth } = useResponsive()
    const { canManage } = useUserRole()
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search, 250)

    const { data, isLoading, isError, error } = useCustomers()
    const analytics = useCustomerAnalytics()

    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState<Customer | null>(null)

    const filtered = useMemo(() => {
        const list = data ?? []
        const q = debounced.trim().toLowerCase()
        if (!q) return list
        return list.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                (c.email ?? '').toLowerCase().includes(q) ||
                (c.doc_number ?? '').toLowerCase().includes(q)
        )
    }, [data, debounced])

    // En grid de 2 columnas, rellena con un espaciador si el total es impar para
    // que la última tarjeta no se estire a todo el ancho.
    const listData = useMemo<(Customer | null)[]>(() => {
        if (columns > 1 && filtered.length % 2 === 1) return [...filtered, null]
        return filtered
    }, [filtered, columns])

    const openCreate = () => {
        setEditing(null)
        setFormOpen(true)
    }
    const openEdit = (customer: Customer) => {
        if (!canManage) return
        setEditing(customer)
        setFormOpen(true)
    }

    const header = (
        <View className="gap-4 pb-3">
            <View className="flex-row gap-3">
                <View className="flex-1">
                    <SearchField
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Buscar por nombre, correo o documento"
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

            {analytics.data ? (
                <View className="flex-row gap-3">
                    <StatTile
                        icon={Users}
                        label="Total clientes"
                        value={String(analytics.data.customers_count)}
                        bg="hsla(217, 91%, 50%, 0.12)"
                        fg="hsl(217, 91%, 50%)"
                    />
                    <StatTile
                        icon={UserPlus}
                        label="Nuevos este mes"
                        value={String(analytics.data.new_customers)}
                        bg="hsla(158, 64%, 38%, 0.12)"
                        fg="hsl(158, 64%, 38%)"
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
                            : 'Aún no hay clientes. Crea el primero.'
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
                    const card = <CustomerCard customer={item} onPress={() => openEdit(item)} />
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

            <CustomerFormModal
                visible={formOpen}
                customer={editing}
                onClose={() => setFormOpen(false)}
            />
        </View>
    )
}

export default Customers
