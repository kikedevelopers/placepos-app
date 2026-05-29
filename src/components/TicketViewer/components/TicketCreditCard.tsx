import { Text, View } from 'react-native'
import { CalendarClock } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'
import { formatShortDate } from '@/utils/dates'
import { CollapsibleSection } from './CollapsibleSection'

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
        <CollapsibleSection
            title="Crédito"
            subtitle={`Saldo ${formatCurrency(credit.balance)}`}
            icon={CalendarClock}
            iconColor={balanceTone}
            iconBg={overdue ? 'hsla(0, 84%, 55%, 0.12)' : 'hsla(32, 95%, 44%, 0.14)'}
            trailing={
                overdue ? (
                    <View
                        className="rounded-full px-2 py-0.5"
                        style={{ backgroundColor: 'hsla(0, 84%, 55%, 0.14)' }}
                    >
                        <Text className="text-[10px] font-bold uppercase" style={{ color: 'hsl(0, 74%, 48%)' }}>
                            Vencido
                        </Text>
                    </View>
                ) : undefined
            }
            defaultOpen={false}
        >
            <View className="pt-1">
                <Row label="Saldo pendiente" value={formatCurrency(credit.balance)} tone={balanceTone} />
                <Row label="Abonado" value={formatCurrency(credit.paidAmount)} />
                <Row label="Total del crédito" value={formatCurrency(credit.totalAmount)} />
                <View className="border-t border-border/50 mt-1.5 pt-1.5">
                    <Row label="Vence" value={credit.dueDate ? formatShortDate(credit.dueDate) : '—'} />
                </View>
            </View>
        </CollapsibleSection>
    )
}
