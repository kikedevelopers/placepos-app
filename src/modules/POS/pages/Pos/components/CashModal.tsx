import { useRef, useState } from 'react'
import { Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { CheckCircle2, X } from 'lucide-react-native'
import { CloseCashPayload } from '@/api/requests/cash'
import { FilterChips, MoneyInput, PrimaryButton, ScreenState } from '@/components'
import { getErrorMessage } from '@/utils/errors'
import { formatCurrency } from '@/utils/numbers'
import { uuidv4 } from '@/utils/id'
import { useCashSummary, useCloseCash, useTransferDestinations } from '../hooks/useCash'

const MODES: readonly { id: 'transfer' | 'reconcile'; label: string }[] = [
    { id: 'transfer', label: 'Trasladar excedente' },
    { id: 'reconcile', label: 'Conciliar y cerrar' }
]

const ERROR_BY_CODE: Record<string, string> = {
    NOTHING_TO_REGISTER: 'No hay excedente para trasladar.',
    INSUFFICIENT_BALANCE: 'Saldo insuficiente en la caja.',
    COUNTED_BELOW_BASE: 'El efectivo contado está por debajo de la base.',
    DESTINATION_REQUIRED: 'Selecciona un destino para el excedente.',
    UNSUPPORTED_DESTINATION: 'Destino no permitido.'
}

const SummaryTile = ({ label, value, fg }: { label: string; value: string; fg: string }) => (
    <View className="flex-1 bg-card rounded-2xl border border-border p-4">
        <Text className="text-muted-foreground text-xs">{label}</Text>
        <Text className="text-base font-bold mt-1" style={{ color: fg }} numberOfLines={1}>
            {value}
        </Text>
    </View>
)

const Body = ({ onClose }: { onClose: () => void }) => {
    const insets = useSafeAreaInsets()
    const summary = useCashSummary()
    const destinations = useTransferDestinations()
    const close = useCloseCash()

    const [mode, setMode] = useState<'transfer' | 'reconcile'>('transfer')
    const [dest, setDest] = useState('')
    const [amount, setAmount] = useState<number | null>(null)
    const [counted, setCounted] = useState<number | null>(null)
    const [error, setError] = useState('')
    const opId = useRef(uuidv4()).current

    // Solo destinos válidos (wallet/bank; 'user' no se soporta en cloud).
    const destinationsList = [
        ...(destinations.data?.wallets ?? []),
        ...(destinations.data?.banks ?? [])
    ].filter((d) => d.type === 'wallet' || d.type === 'bank')
    const options = destinationsList.map((d) => ({ id: String(d.id), label: d.name }))

    const submit = () => {
        setError('')
        const selected = destinationsList.find((d) => String(d.id) === dest)
        if (!selected) {
            setError('Selecciona un destino para el excedente.')
            return
        }
        const payload: CloseCashPayload = {
            destinationType: selected.type as 'wallet' | 'bank',
            destinationId: selected.id,
            reconcile: mode === 'reconcile',
            amount_to_transfer: mode === 'transfer' ? amount ?? 0 : 0,
            ...(mode === 'reconcile' ? { counted_amount: counted ?? 0 } : {})
        }
        close.mutate(
            { payload, idempotencyKey: opId },
            {
                onError: (e) => {
                    const code = (e as { payload?: { code?: string } }).payload?.code
                    setError(
                        (code && ERROR_BY_CODE[code]) ??
                            getErrorMessage(e) ??
                            'No se pudo cerrar la caja.'
                    )
                }
            }
        )
    }

    if (close.data) {
        return (
            <View className="flex-1 items-center justify-center px-8">
                <View
                    className="w-14 h-14 rounded-full items-center justify-center mb-3"
                    style={{ backgroundColor: 'hsla(158, 64%, 38%, 0.12)' }}
                >
                    <CheckCircle2 size={30} color="hsl(158, 64%, 38%)" strokeWidth={2} />
                </View>
                <Text className="text-foreground text-lg font-bold">{close.data.message}</Text>
                <Text className="text-muted-foreground text-sm mt-2">
                    Trasladado: {formatCurrency(close.data.moved_amount)}
                </Text>
                <Text className="text-muted-foreground text-sm">
                    Diferencia: {formatCurrency(close.data.difference)}
                </Text>
                <Text className="text-muted-foreground text-sm">
                    Saldo final: {formatCurrency(close.data.new_balance)}
                </Text>
                <View className="w-full max-w-xs mt-5">
                    <PrimaryButton label="Listo" onPress={onClose} />
                </View>
            </View>
        )
    }

    return (
        <ScrollView contentContainerClassName="p-5 gap-4" keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled">
            {summary.isLoading ? <ScreenState kind="loading" /> : null}
            {summary.isError ? (
                <ScreenState kind="error" message={getErrorMessage(summary.error)} />
            ) : null}

            {summary.data ? (
                <View className="flex-row gap-3">
                    <SummaryTile label="Saldo" value={formatCurrency(summary.data.balance)} fg="hsl(217, 91%, 50%)" />
                    <SummaryTile label="Base" value={formatCurrency(summary.data.base_amount)} fg="hsl(215, 16%, 40%)" />
                    <SummaryTile
                        label="Disponible"
                        value={formatCurrency(summary.data.available_to_move)}
                        fg="hsl(158, 64%, 38%)"
                    />
                </View>
            ) : null}

            <View className="gap-2">
                <Text className="text-foreground/70 text-[13px] font-semibold">Acción</Text>
                <FilterChips options={MODES} value={mode} onChange={setMode} />
            </View>

            <View className="gap-2">
                <Text className="text-foreground/70 text-[13px] font-semibold">Destino del excedente</Text>
                {options.length > 0 ? (
                    <FilterChips options={options} value={dest} onChange={setDest} />
                ) : (
                    <Text className="text-muted-foreground text-xs">No hay destinos configurados.</Text>
                )}
            </View>

            {mode === 'transfer' ? (
                <MoneyInput label="Monto a trasladar" value={amount} onChangeValue={setAmount} prefix="$ " />
            ) : (
                <MoneyInput label="Efectivo contado" value={counted} onChangeValue={setCounted} prefix="$ " />
            )}

            {error ? <Text className="text-destructive text-xs">{error}</Text> : null}

            <View style={{ marginTop: 8, marginBottom: insets.bottom }}>
                <PrimaryButton
                    label={mode === 'reconcile' ? 'Conciliar y cerrar' : 'Trasladar'}
                    loading={close.isPending}
                    onPress={submit}
                />
            </View>
        </ScrollView>
    )
}

export const CashModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
    const insets = useSafeAreaInsets()
    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
                <View className="flex-row items-center justify-between px-3 py-2 border-b border-border/70 bg-card">
                    <Pressable onPress={onClose} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                        <X size={22} color="hsl(215, 16%, 40%)" />
                    </Pressable>
                    <Text className="text-foreground text-base font-bold">Caja</Text>
                    <View className="w-10" />
                </View>
                {visible ? <Body onClose={onClose} /> : null}
            </View>
        </Modal>
    )
}
