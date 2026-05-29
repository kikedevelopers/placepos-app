import { Text, View } from 'react-native'
import { CalendarClock } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'
import { formatShortDate } from '@/utils/dates'

const Row = ({ label, value, tone }: { label: string; value: string; tone?: string }) => (
    <View className="flex-row items-center justify-between py-1.5">
        <Text className="text-muted-foreground text-sm">{label}</Text>
        <Text className="text-sm font-semibold tabular-nums" style={tone ? { color: tone } : undefined}>
            {value}
        </Text>
    </View>
)

export const TicketCreditCard = ({ credit }: { credit: NonNullable<SaleDetail['credit']> }) => {
    const overdue = credit.dueDate ? new Date(credit.dueDate) < new Date() && credit.balance > 0 : false
    const balanceTone = overdue ? 'hsl(0, 74%, 48%)' : 'hsl(32, 95%, 40%)'

    return (
        <View
            className="rounded-2xl border p-4"
            style={{
                backgroundColor: overdue ? 'hsla(0, 84%, 55%, 0.06)' : 'hsla(32, 95%, 44%, 0.08)',
                borderColor: overdue ? 'hsla(0, 84%, 55%, 0.28)' : 'hsla(32, 95%, 44%, 0.28)'
            }}
        >
            <View className="flex-row items-center gap-2.5 mb-2">
                <View
                    className="h-8 w-8 rounded-xl items-center justify-center"
                    style={{ backgroundColor: overdue ? 'hsla(0, 84%, 55%, 0.12)' : 'hsla(32, 95%, 44%, 0.14)' }}
                >
                    <CalendarClock size={16} color={balanceTone} strokeWidth={2.2} />
                </View>
                <Text className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex-1">
                    Crédito
                </Text>
                {overdue ? (
                    <Text className="text-[10px] font-bold uppercase" style={{ color: 'hsl(0, 74%, 48%)' }}>
                        Vencido
                    </Text>
                ) : null}
            </View>

            <Row label="Saldo pendiente" value={formatCurrency(credit.balance)} tone={balanceTone} />
            <Row label="Abonado" value={formatCurrency(credit.paidAmount)} />
            <Row label="Total del crédito" value={formatCurrency(credit.totalAmount)} />
            <View className="border-t border-border/50 mt-1.5 pt-1.5">
                <Row label="Vence" value={credit.dueDate ? formatShortDate(credit.dueDate) : '—'} />
            </View>
        </View>
    )
}
