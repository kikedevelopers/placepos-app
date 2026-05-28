import { useState } from 'react'
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native'
import { Check } from 'lucide-react-native'
import { getErrorMessage } from '@/utils/errors'
import { useCategories, useCreateCategory } from '../hooks/useCatalogs'
import { SelectChip } from './SelectChip'

type CategoryFieldProps = {
    value: number | null
    onSelect: (id: number | null) => void
}

export const CategoryField = ({ value, onSelect }: CategoryFieldProps) => {
    const { data } = useCategories()
    const createMut = useCreateCategory()
    const [creating, setCreating] = useState(false)
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    const submitNew = () => {
        const trimmed = name.trim()
        if (!trimmed || createMut.isPending) return
        setError('')
        createMut.mutate(trimmed, {
            onSuccess: (category) => {
                onSelect(category.id)
                setName('')
                setCreating(false)
            },
            onError: (e) => setError(getErrorMessage(e) ?? 'No se pudo crear la categoría.')
        })
    }

    const categories = (data ?? []).filter((c) => !c.is_archived)

    return (
        <View>
            <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">Categoría</Text>
            <View className="flex-row flex-wrap gap-2">
                <SelectChip label="Ninguna" active={value === null} onPress={() => onSelect(null)} />
                {categories.map((category) => (
                    <SelectChip
                        key={category.id}
                        label={category.name}
                        active={value === category.id}
                        onPress={() => onSelect(category.id)}
                    />
                ))}
                <SelectChip label="+ Nueva" dashed onPress={() => setCreating((v) => !v)} />
            </View>

            {creating ? (
                <View className="flex-row gap-2 mt-2">
                    <View className="flex-1 h-11 px-3 justify-center rounded-xl border border-border bg-card">
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Nombre de la categoría"
                            placeholderTextColor="hsl(215, 16%, 62%)"
                            selectionColor="hsl(217, 91%, 50%)"
                            className="text-foreground text-sm"
                            style={{ paddingVertical: 0 }}
                            onSubmitEditing={submitNew}
                        />
                    </View>
                    <Pressable
                        onPress={submitNew}
                        className="w-11 h-11 rounded-xl bg-primary items-center justify-center active:opacity-80"
                    >
                        {createMut.isPending ? (
                            <ActivityIndicator color="white" size="small" />
                        ) : (
                            <Check size={20} color="white" strokeWidth={2.5} />
                        )}
                    </Pressable>
                </View>
            ) : null}
            {error ? <Text className="text-destructive text-xs mt-1.5 ml-0.5">{error}</Text> : null}
        </View>
    )
}
