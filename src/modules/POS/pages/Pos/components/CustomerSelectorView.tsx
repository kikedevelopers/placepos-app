import { useMemo, useState } from 'react'
import { FlatList, Pressable, Text, View } from 'react-native'
import { ArrowLeft, Check, User } from 'lucide-react-native'
import { PosCustomer } from '@/api/requests/pos'
import { SearchField } from '@/components'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { usePosCustomers } from '../hooks/usePosData'

type CustomerSelectorViewProps = {
    selectedId: number | null
    onSelect: (customer: PosCustomer | null) => void
    onBack: () => void
}

export const CustomerSelectorView = ({ selectedId, onSelect, onBack }: CustomerSelectorViewProps) => {
    const { data } = usePosCustomers()
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search, 200)

    const filtered = useMemo(() => {
        const list = data ?? []
        const q = debounced.trim().toLowerCase()
        if (!q) return list
        return list.filter(
            (c) => c.name.toLowerCase().includes(q) || (c.address ?? '').toLowerCase().includes(q)
        )
    }, [data, debounced])

    return (
        <View className="flex-1">
            <View className="flex-row items-center gap-2 px-3 py-2 border-b border-border/70 bg-card">
                <Pressable onPress={onBack} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                    <ArrowLeft size={22} color="hsl(215, 16%, 40%)" />
                </Pressable>
                <Text className="text-foreground text-base font-bold">Seleccionar cliente</Text>
            </View>

            <View className="px-5 pt-4 gap-3">
                <SearchField value={search} onChangeText={setSearch} placeholder="Buscar cliente" />
                <Pressable
                    onPress={() => onSelect(null)}
                    className="flex-row items-center justify-between py-3 border-b border-border/50 active:opacity-70"
                >
                    <Text className="text-muted-foreground text-sm">Sin cliente (consumidor final)</Text>
                    {selectedId === null ? <Check size={16} color="hsl(217, 91%, 50%)" /> : null}
                </Pressable>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={(c) => String(c.id)}
                contentContainerClassName="px-5 pb-8"
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => onSelect(item)}
                        className="flex-row items-center gap-3 py-3 border-b border-border/50 active:opacity-70"
                    >
                        <View
                            className="w-9 h-9 rounded-full items-center justify-center"
                            style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                        >
                            <User size={16} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                        </View>
                        <View className="flex-1">
                            <Text className="text-foreground text-sm font-medium" numberOfLines={1}>
                                {item.name}
                            </Text>
                            {item.address ? (
                                <Text className="text-muted-foreground text-[11px]" numberOfLines={1}>
                                    {item.address}
                                </Text>
                            ) : null}
                        </View>
                        {selectedId === item.id ? <Check size={16} color="hsl(217, 91%, 50%)" /> : null}
                    </Pressable>
                )}
            />
        </View>
    )
}
