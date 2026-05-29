import { Text, View } from 'react-native'
import { ArrowLeftRight, Banknote, CreditCard, History, LucideIcon, Wallet } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'
import { formatDateTime } from '@/utils/dates'
import { CollapsibleSection } from './CollapsibleSection'

type Method = SaleDetail['payments'][number]['paymentMethod']

const METHOD: Record<Method, { label: string; icon: LucideIcon; fg: string; bg: string }> = {
    CASH: { label: 'Efectivo', icon: Banknote, fg: 'hsl(158, 64%, 34%)', bg: 'hsla(158, 64%, 38%, 0.12)' },
    TRANSFER: {
        label: 'Transferencia',
        icon: ArrowLeftRight,
        fg: 'hsl(217, 91%, 50%)',
        bg: 'hsla(217, 91%, 50%, 0.12)'
    },
    CREDIT: { label: 'Crédito', icon: CreditCard, fg: 'hsl(258, 70%, 56%)', bg: 'hsla(258, 70%, 56%, 0.12)' }
}

const PaymentRow = ({
    payment,
    first
}: {
    payment: SaleDetail['payments'][number]
    first: boolean
}) => {
    const meta = METHOD[payment.paymentMethod] ?? {
        label: payment.paymentMethod,
        icon: Wallet,
        fg: 'hsl(215, 16%, 50%)',
        bg: 'hsla(215, 16%, 47%, 0.12)'
    }
    const Icon = meta.icon
    return (
        <View
            className="flex-row items-center gap-3 py-3"
            style={first ? undefined : { borderTopWidth: 1, borderColor: 'hsla(215, 16%, 47%, 0.18)' }}
        >
            <View
                className="h-9 w-9 rounded-xl items-center justify-center"
                style={{ backgroundColor: meta.bg }}
            >
                <Icon size={16} color={meta.fg} strokeWidth={2.2} />
            </View>
            <View className="flex-1 min-w-0">
                <Text className="text-foreground text-sm font-medium" numberOfLines={1}>
                    {meta.label}
                </Text>
                <Text className="text-muted-foreground/80 text-[11px] mt-0.5">
                    {formatDateTime(payment.createdAt)}
                </Text>
            </View>
            <View className="items-end">
                <Text className="text-foreground text-sm font-semibold tabular-nums">
                    {formatCurrency(payment.amountPaid)}
                </Text>
                {payment.changeAmount > 0 ? (
                    <Text className="text-muted-foreground text-[11px] mt-0.5 tabular-nums">
                        Cambio: {formatCurrency(payment.changeAmount)}
                    </Text>
                ) : null}
            </View>
        </View>
    )
}

const CountPill = ({ n }: { n: number }) => (
    <View className="rounded-full px-2 py-0.5" style={{ backgroundColor: 'hsla(215, 16%, 47%, 0.14)' }}>
        <Text className="text-muted-foreground text-[11px] font-semibold tabular-nums">{n}</Text>
    </View>
)

export const TicketPayments = ({ sale }: { sale: SaleDetail }) => {
    const payments = sale.payments
    const count = payments.length
    const total = payments.reduce((sum, p) => sum + p.amountPaid, 0)

    return (
        <CollapsibleSection
            title="Abonos y movimientos"
            subtitle={count === 0 ? 'Sin movimientos registrados' : `${count} registrado${count === 1 ? '' : 's'}`}
            icon={History}
            iconColor="hsl(258, 70%, 56%)"
            iconBg="hsla(258, 70%, 56%, 0.12)"
            trailing={count > 0 ? <CountPill n={count} /> : undefined}
            defaultOpen={false}
        >
            {count === 0 ? (
                <Text className="text-muted-foreground text-xs pt-2 leading-relaxed">
                    Los pagos y movimientos aparecerán aquí cuando se registren.
                </Text>
            ) : (
                <View className="pt-2 gap-3">
                    <View>
                        {payments.map((p, i) => (
                            <PaymentRow key={p.id} payment={p} first={i === 0} />
                        ))}
                    </View>

                    <View
                        className="rounded-xl p-3 gap-1.5"
                        style={{
                            borderWidth: 1,
                            borderColor: 'hsla(215, 16%, 47%, 0.18)',
                            backgroundColor: 'hsla(215, 16%, 47%, 0.05)'
                        }}
                    >
                        <View className="flex-row items-center justify-between">
                            <Text className="text-muted-foreground text-xs">Pagos realizados</Text>
                            <Text className="text-foreground text-xs font-medium tabular-nums">
                                +{formatCurrency(total)}
                            </Text>
                        </View>
                        <View className="flex-row items-center justify-between border-t border-border/50 pt-2">
                            <Text className="text-foreground text-xs font-medium">Total consolidado</Text>
                            <Text className="text-success text-sm font-semibold tabular-nums">
                                {formatCurrency(total)}
                            </Text>
                        </View>
                    </View>
                </View>
            )}
        </CollapsibleSection>
    )
}
