import { useState } from 'react'
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native'
import { Check } from 'lucide-react-native'
import { getErrorMessage } from '@/utils/errors'
import { parseDecimal } from '@/utils/numbers'
import { usePackagings, useCreatePackaging } from '../hooks/useCatalogs'
import { SelectChip } from './SelectChip'

type PackagingFieldProps = {
    value: number | null
    onSelect: (id: number | null) => void
}

export const PackagingField = ({ value, onSelect }: PackagingFieldProps) => {
    const { data } = usePackagings()
    const createMut = useCreatePackaging()
    const [creating, setCreating] = useState(false)
    const [name, setName] = useState('')
    const [factor, setFactor] = useState('')
    const [error, setError] = useState('')

    const submitNew = () => {
        const trimmed = name.trim()
        const numeric = parseDecimal(factor)
        if (!trimmed || !Number.isFinite(numeric) || numeric <= 0 || createMut.isPending) return
        setError('')
        createMut.mutate(
            { name: trimmed, value: numeric },
            {
                onSuccess: (packaging) => {
                    onSelect(packaging.id)
                    setName('')
                    setFactor('')
                    setCreating(false)
                },
                onError: (e) => setError(getErrorMessage(e) ?? 'No se pudo crear el empaque.')
            }
        )
    }

    const packagings = (data ?? []).filter((p) => !p.is_archived)

    return (
        <View>
            <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">
                Empaque / Presentación
            </Text>
            <View className="flex-row flex-wrap gap-2">
                <SelectChip label="Ninguno" active={value === null} onPress={() => onSelect(null)} />
                {packagings.map((packaging) => (
                    <SelectChip
                        key={packaging.id}
                        label={`${packaging.name} (${packaging.value})`}
                        active={value === packaging.id}
                        onPress={() => onSelect(packaging.id)}
                    />
                ))}
                <SelectChip label="+ Nuevo" dashed onPress={() => setCreating((v) => !v)} />
            </View>

            {creating ? (
                <View className="flex-row gap-2 mt-2">
                    <View className="flex-1 h-11 px-3 justify-center rounded-xl border border-border bg-card">
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Nombre (ej. Caja)"
                            placeholderTextColor="hsl(215, 16%, 62%)"
                            selectionColor="hsl(217, 91%, 50%)"
                            className="text-foreground text-sm"
                            style={{ paddingVertical: 0 }}
                        />
                    </View>
                    <View className="w-20 h-11 px-3 justify-center rounded-xl border border-border bg-card">
                        <TextInput
                            value={factor}
                            onChangeText={setFactor}
                            placeholder="Unid."
                            placeholderTextColor="hsl(215, 16%, 62%)"
                            keyboardType="decimal-pad"
                            selectionColor="hsl(217, 91%, 50%)"
                            className="text-foreground text-sm"
                            style={{ paddingVertical: 0 }}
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
