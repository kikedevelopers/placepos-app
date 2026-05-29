import { Text, View } from 'react-native'
import { ArrowLeftRight, Banknote, CreditCard, LucideIcon, Wallet } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'
import { InfoSection } from './InfoSection'

type Method = SaleDetail['payments'][number]['paymentMethod']

const METHOD: Record<Method, { label: string; icon: LucideIcon }> = {
    CASH: { label: 'Efectivo', icon: Banknote },
    TRANSFER: { label: 'Transferencia', icon: ArrowLeftRight },
    CREDIT: { label: 'Crédito', icon: CreditCard }
}

const PaymentRow = ({ payment }: { payment: SaleDetail['payments'][number] }) => {
    const meta = METHOD[payment.paymentMethod] ?? { label: payment.paymentMethod, icon: Wallet }
    const Icon = meta.icon
    return (
        <View className="flex-row items-center gap-3 py-2 border-b border-border/40">
            <Icon size={16} color="hsl(215, 16%, 50%)" strokeWidth={2} />
            <View className="flex-1">
                <Text className="text-foreground text-sm">{meta.label}</Text>
                {payment.changeAmount > 0 ? (
                    <Text className="text-muted-foreground text-[11px] mt-0.5 tabular-nums">
                        Cambio {formatCurrency(payment.changeAmount)}
                    </Text>
                ) : null}
            </View>
            <Text className="text-foreground text-sm font-semibold tabular-nums">
                {formatCurrency(payment.amountPaid)}
            </Text>
        </View>
    )
}

export const TicketPayments = ({ sale }: { sale: SaleDetail }) => {
    if (sale.payments.length === 0) return null
    return (
        <InfoSection
            title="Pagos"
            icon={Wallet}
            iconColor="hsl(158, 64%, 34%)"
            iconBg="hsla(158, 64%, 38%, 0.12)"
        >
            {sale.payments.map((payment) => (
                <PaymentRow key={payment.id} payment={payment} />
            ))}
        </InfoSection>
    )
}
