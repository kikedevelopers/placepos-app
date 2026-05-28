import { useEffect, useState } from 'react'
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native'
import { Check, Plus, X } from 'lucide-react-native'
import { parseDecimal } from '@/utils/numbers'

export type AutocompleteOption = { id: number; label: string }

type CreateConfig = {
    pending: boolean
    error?: string
    // Campo extra opcional para entidades que requieren un dato más (ej. el
    // valor/unidades de un empaque). Si está presente, "Crear" pide ese dato.
    extra?: { placeholder: string }
    onCreate: (name: string, extra: number | null) => void
}

type AutocompleteFieldProps = {
    label: string
    placeholder: string
    value: number | null
    options: AutocompleteOption[]
    onSelect: (id: number | null) => void
    create?: CreateConfig
}

const MAX_VISIBLE = 6

export const AutocompleteField = ({
    label,
    placeholder,
    value,
    options,
    onSelect,
    create
}: AutocompleteFieldProps) => {
    const selected = options.find((o) => o.id === value) ?? null
    const selectedLabel = selected?.label
    const [query, setQuery] = useState(selectedLabel ?? '')
    const [open, setOpen] = useState(false)
    const [extraOpen, setExtraOpen] = useState(false)
    const [extra, setExtra] = useState('')

    // Solo sincroniza el texto cuando hay una opción coincidente. Si el value
    // apunta a una opción aún no cargada (ej. recién creada antes del refetch),
    // NO se borra lo tecleado (evita el parpadeo a vacío).
    useEffect(() => {
        if (selectedLabel !== undefined) setQuery(selectedLabel)
    }, [selectedLabel])

    const trimmed = query.trim()
    const filtered = options.filter((o) => o.label.toLowerCase().includes(trimmed.toLowerCase()))
    const exactMatch = options.some((o) => o.label.toLowerCase() === trimmed.toLowerCase())
    const showCreate = !!create && trimmed.length > 0 && !exactMatch

    const pick = (option: AutocompleteOption) => {
        onSelect(option.id)
        setQuery(option.label)
        setOpen(false)
        setExtraOpen(false)
    }

    const clear = () => {
        onSelect(null)
        setQuery('')
        setOpen(false)
        setExtraOpen(false)
    }

    const startCreate = () => {
        if (create?.extra) {
            setExtraOpen(true)
            return
        }
        create?.onCreate(trimmed, null)
        setOpen(false)
    }

    const confirmCreate = () => {
        const extraValue = create?.extra ? parseDecimal(extra) : null
        if (create?.extra && (!Number.isFinite(extraValue ?? NaN) || (extraValue ?? 0) <= 0)) return
        create?.onCreate(trimmed, extraValue)
        setExtra('')
        setExtraOpen(false)
        setOpen(false)
    }

    return (
        <View>
            <Text className="text-foreground/70 text-[13px] font-semibold mb-2 ml-0.5">{label}</Text>
            <View
                className="flex-row items-center h-[52px] px-3.5 rounded-xl"
                style={{
                    borderWidth: 1.5,
                    borderColor: open ? 'hsl(217, 91%, 50%)' : 'hsla(214, 32%, 89%, 0.9)',
                    backgroundColor: 'hsla(0, 0%, 100%, 0.7)'
                }}
            >
                <TextInput
                    value={query}
                    onChangeText={(t) => {
                        setQuery(t)
                        setOpen(true)
                        setExtraOpen(false)
                    }}
                    onFocus={() => setOpen(true)}
                    placeholder={placeholder}
                    placeholderTextColor="hsl(215, 16%, 62%)"
                    selectionColor="hsl(217, 91%, 50%)"
                    className="flex-1 text-foreground text-base"
                    style={{ paddingVertical: 0 }}
                />
                {query ? (
                    <Pressable onPress={clear} hitSlop={8} className="ml-2 active:opacity-60">
                        <X size={16} color="hsl(215, 16%, 47%)" />
                    </Pressable>
                ) : null}
            </View>

            {open ? (
                <View className="mt-2 rounded-xl border border-border bg-card overflow-hidden">
                    {filtered.slice(0, MAX_VISIBLE).map((option) => (
                        <Pressable
                            key={option.id}
                            onPress={() => pick(option)}
                            className="flex-row items-center justify-between px-3.5 py-3 border-b border-border/50 active:bg-secondary/60"
                        >
                            <Text className="text-foreground text-sm">{option.label}</Text>
                            {value === option.id ? (
                                <Check size={16} color="hsl(217, 91%, 50%)" />
                            ) : null}
                        </Pressable>
                    ))}

                    {showCreate && !extraOpen ? (
                        <Pressable
                            onPress={startCreate}
                            className="flex-row items-center gap-2 px-3.5 py-3 active:bg-secondary/60"
                        >
                            <Plus size={16} color="hsl(217, 91%, 50%)" />
                            <Text className="text-primary text-sm font-medium">
                                Crear «{trimmed}»
                            </Text>
                        </Pressable>
                    ) : null}

                    {extraOpen && create?.extra ? (
                        <View className="flex-row items-center gap-2 px-3 py-2.5">
                            <View className="flex-1 h-10 px-3 justify-center rounded-lg border border-border">
                                <TextInput
                                    value={extra}
                                    onChangeText={setExtra}
                                    placeholder={create.extra.placeholder}
                                    placeholderTextColor="hsl(215, 16%, 62%)"
                                    keyboardType="decimal-pad"
                                    selectionColor="hsl(217, 91%, 50%)"
                                    className="text-foreground text-sm"
                                    style={{ paddingVertical: 0 }}
                                />
                            </View>
                            <Pressable
                                onPress={confirmCreate}
                                className="w-10 h-10 rounded-lg bg-primary items-center justify-center active:opacity-80"
                            >
                                {create.pending ? (
                                    <ActivityIndicator color="white" size="small" />
                                ) : (
                                    <Check size={18} color="white" strokeWidth={2.5} />
                                )}
                            </Pressable>
                        </View>
                    ) : null}

                    {filtered.length === 0 && !showCreate ? (
                        <Text className="text-muted-foreground text-xs px-3.5 py-3">
                            Sin coincidencias.
                        </Text>
                    ) : null}
                </View>
            ) : null}

            {create?.error ? (
                <Text className="text-destructive text-xs mt-1.5 ml-0.5">{create.error}</Text>
            ) : null}
        </View>
    )
}
