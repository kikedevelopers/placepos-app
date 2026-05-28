import { Pressable, ScrollView, Share, Text, View } from 'react-native'
import { ArrowLeft } from 'lucide-react-native'
import { useProfile } from '@/hooks/useProfile'
import { PrimaryButton, ScreenState } from '@/components'
import { getErrorMessage } from '@/utils/errors'
import { formatCurrency, formatNumber } from '@/utils/numbers'
import { formatDateTime } from '@/utils/dates'
import { useSale } from '../hooks/useSales'
import { buildReceipt } from '../utils/receipt'

const METHOD_LABEL: Record<string, string> = {
    CASH: 'Efectivo',
    TRANSFER: 'Transferencia',
    CREDIT: 'Crédito'
}
const SECTION = 'text-[11px] uppercase text-muted-foreground/70 mb-1'

export const SaleDetailView = ({ saleId, onBack }: { saleId: number; onBack: () => void }) => {
    const { data: sale, isLoading, isError, error } = useSale(saleId)
    const { data: profile } = useProfile()
    const company = profile?.payload?.company_profile?.primary?.name ?? ''

    const share = async () => {
        if (!sale) return
        try {
            await Share.share({ message: buildReceipt(sale, company) })
        } catch {
            // El usuario canceló o el share no está disponible; sin acción.
        }
    }

    return (
        <View className="flex-1">
            <View className="flex-row items-center gap-2 px-3 py-2 border-b border-border/70 bg-card">
                <Pressable onPress={onBack} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                    <ArrowLeft size={22} color="hsl(215, 16%, 40%)" />
                </Pressable>
                <Text className="text-foreground text-base font-bold">Detalle del ticket</Text>
            </View>

            {isLoading ? <ScreenState kind="loading" /> : null}
            {isError || (!isLoading && !sale) ? (
                <ScreenState kind="error" message={getErrorMessage(error)} />
            ) : null}

            {sale ? (
                <>
                    <ScrollView contentContainerClassName="p-5 gap-4" showsVerticalScrollIndicator={false}>
                        <View className="bg-card rounded-2xl border border-border p-4">
                            <View className="flex-row items-center justify-between">
                                <Text className="text-foreground text-base font-bold">
                                    {sale.saleNumber ?? sale.ticketNumber}
                                </Text>
                                <View
                                    className="rounded-full px-2 py-0.5"
                                    style={{
                                        backgroundColor:
                                            sale.ticketType === 'SALE'
                                                ? 'hsla(158, 64%, 38%, 0.12)'
                                                : 'hsla(32, 95%, 44%, 0.14)'
                                    }}
                                >
                                    <Text
                                        className={`text-[10px] font-semibold ${sale.ticketType === 'SALE' ? 'text-success' : 'text-warning'}`}
                                    >
                                        {sale.ticketType === 'SALE' ? 'Venta' : 'Pedido'}
                                    </Text>
                                </View>
                            </View>
                            <Text className="text-muted-foreground text-xs mt-1">
                                {formatDateTime(sale.createdAt)} · {sale.customerName}
                            </Text>
                        </View>

                        <View className="bg-card rounded-2xl border border-border p-4">
                            <Text className={SECTION} style={{ letterSpacing: 1 }}>
                                Productos
                            </Text>
                            {sale.lines.map((l) => (
                                <View key={l.id} className="flex-row items-center justify-between py-1.5">
                                    <Text className="text-foreground text-sm flex-1 pr-3" numberOfLines={1}>
                                        {formatNumber(l.quantity)} × {l.name}
                                    </Text>
                                    <Text className="text-foreground text-sm font-semibold">
                                        {formatCurrency(l.total)}
                                    </Text>
                                </View>
                            ))}
                            <View className="flex-row items-center justify-between pt-2 mt-1 border-t border-border/60">
                                <Text className="text-foreground text-sm font-semibold">Total</Text>
                                <Text className="text-primary text-base font-bold">
                                    {formatCurrency(sale.total)}
                                </Text>
                            </View>
                        </View>

                        {sale.payments.length > 0 ? (
                            <View className="bg-card rounded-2xl border border-border p-4">
                                <Text className={SECTION} style={{ letterSpacing: 1 }}>
                                    Pagos
                                </Text>
                                {sale.payments.map((p) => (
                                    <View key={p.id} className="flex-row items-center justify-between py-1.5">
                                        <Text className="text-muted-foreground text-sm">
                                            {METHOD_LABEL[p.paymentMethod] ?? p.paymentMethod}
                                            {p.changeAmount > 0 ? ` · cambio ${formatCurrency(p.changeAmount)}` : ''}
                                        </Text>
                                        <Text className="text-foreground text-sm font-semibold">
                                            {formatCurrency(p.amountPaid)}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        ) : null}

                        {sale.credit ? (
                            <View
                                className="rounded-2xl border p-4"
                                style={{
                                    backgroundColor: 'hsla(32, 95%, 44%, 0.08)',
                                    borderColor: 'hsla(32, 95%, 44%, 0.30)'
                                }}
                            >
                                <Text className={SECTION} style={{ letterSpacing: 1 }}>
                                    Crédito
                                </Text>
                                <View className="flex-row items-center justify-between py-1">
                                    <Text className="text-muted-foreground text-sm">Saldo</Text>
                                    <Text className="text-warning text-sm font-bold">
                                        {formatCurrency(sale.credit.balance)}
                                    </Text>
                                </View>
                                <Text className="text-muted-foreground text-[11px]">
                                    Vence {sale.credit.dueDate || '—'}
                                </Text>
                            </View>
                        ) : null}
                    </ScrollView>

                    <View className="border-t border-border/70 px-5 py-3 bg-card">
                        <PrimaryButton label="Compartir recibo" onPress={share} />
                    </View>
                </>
            ) : null}
        </View>
    )
}
