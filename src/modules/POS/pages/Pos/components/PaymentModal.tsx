import { Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AlertCircle, X } from 'lucide-react-native'
import { PaymentMethod } from '@/api/requests/pos'
import { FilterChips, MoneyInput, PrimaryButton } from '@/components'
import { formatCurrency } from '@/utils/numbers'
import { usePosBanks } from '../hooks/usePosData'
import { ChargeOrder, usePayment } from '../hooks/usePayment'

const METHODS: readonly { id: PaymentMethod; label: string }[] = [
    { id: 'CASH', label: 'Efectivo' },
    { id: 'TRANSFER', label: 'Transferencia' },
    { id: 'CREDIT', label: 'Crédito' }
]
const DUE_OPTIONS: readonly { id: string; label: string }[] = [
    { id: '1', label: 'Mañana' },
    { id: '7', label: '7 días' },
    { id: '15', label: '15 días' },
    { id: '30', label: '30 días' }
]

const Body = ({ order, onClose, onPaid }: { order: ChargeOrder; onClose: () => void; onPaid: () => void }) => {
    const insets = useSafeAreaInsets()
    const { data: banks } = usePosBanks()
    const p = usePayment(order, banks ?? [], onPaid)

    return (
        <View className="flex-1 bg-background">
            <View className="bg-card border-b border-border/70" style={{ paddingTop: insets.top }}>
                <View className="flex-row items-center justify-between px-3 py-2">
                    <Pressable onPress={onClose} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                        <X size={22} color="hsl(215, 16%, 40%)" />
                    </Pressable>
                    <Text className="text-foreground text-base font-bold">Cobrar pedido</Text>
                    <View className="w-10" />
                </View>
            </View>

            <ScrollView
                contentContainerClassName="p-5 gap-5"
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            >
                <View className="items-center bg-card rounded-2xl border border-border py-5">
                    <Text className="text-muted-foreground text-xs">Total a cobrar · {order.ticket_number}</Text>
                    <Text className="text-foreground text-3xl font-bold mt-1">{formatCurrency(p.total)}</Text>
                    <Text className="text-muted-foreground text-xs mt-1">
                        {order.customer_name ?? 'Consumidor final'}
                    </Text>
                </View>

                <View className="gap-2">
                    <Text className="text-foreground/70 text-[13px] font-semibold">Método de pago</Text>
                    <FilterChips options={METHODS} value={p.method} onChange={p.setMethod} />
                    {p.isCredit && !p.hasCustomer ? (
                        <Text className="text-warning text-xs">
                            Selecciona un cliente para registrar el crédito.
                        </Text>
                    ) : null}
                </View>

                {p.method === 'CASH' ? (
                    <View className="gap-2">
                        <MoneyInput
                            label="Monto recibido"
                            value={p.amountPaid}
                            onChangeValue={p.setAmountPaid}
                            prefix="$ "
                        />
                        <View className="flex-row items-center justify-between px-1">
                            <Text className="text-muted-foreground text-sm">Cambio</Text>
                            <Text className="text-success text-base font-bold">{formatCurrency(p.change)}</Text>
                        </View>
                    </View>
                ) : null}

                {p.method === 'TRANSFER' ? (
                    <View className="gap-2">
                        <Text className="text-foreground/70 text-[13px] font-semibold">Banco / cuenta</Text>
                        {banks && banks.length > 0 ? (
                            <FilterChips
                                options={banks.map((b) => ({ id: String(b.id), label: b.name }))}
                                value={p.bankId}
                                onChange={p.setBankId}
                            />
                        ) : (
                            <Text className="text-muted-foreground text-xs">No hay cuentas configuradas.</Text>
                        )}
                    </View>
                ) : null}

                {p.isCredit ? (
                    <View className="gap-2">
                        <Text className="text-foreground/70 text-[13px] font-semibold">Vencimiento del crédito</Text>
                        <FilterChips options={DUE_OPTIONS} value={p.duePreset} onChange={p.setDuePreset} />
                        <View className="flex-row items-center justify-between px-1">
                            <Text className="text-muted-foreground text-sm">A crédito</Text>
                            <Text className="text-warning text-base font-bold">{formatCurrency(p.creditAmount)}</Text>
                        </View>
                    </View>
                ) : null}

                {p.submitError ? (
                    <View
                        className="flex-row items-start gap-2 rounded-xl px-3 py-2.5"
                        style={{ backgroundColor: 'hsla(0, 84%, 55%, 0.10)', borderWidth: 1, borderColor: 'hsla(0, 84%, 55%, 0.30)' }}
                    >
                        <AlertCircle size={15} color="hsl(0, 84%, 55%)" />
                        <Text className="text-destructive text-xs flex-1 leading-4">{p.submitError}</Text>
                    </View>
                ) : null}
            </ScrollView>

            <View className="bg-card border-t border-border/70 px-5 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
                <PrimaryButton
                    label={`Confirmar · ${formatCurrency(p.total)}`}
                    loading={p.isPending}
                    disabled={!p.canConfirm}
                    onPress={p.submit}
                />
            </View>
        </View>
    )
}

export const PaymentModal = ({
    visible,
    order,
    onClose,
    onPaid
}: {
    visible: boolean
    order: ChargeOrder | null
    onClose: () => void
    onPaid: () => void
}) => (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
        {visible && order ? (
            <Body key={order.invoice_id} order={order} onClose={onClose} onPaid={onPaid} />
        ) : null}
    </Modal>
)
