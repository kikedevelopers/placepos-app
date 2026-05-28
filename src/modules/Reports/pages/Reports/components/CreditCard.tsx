import { Text, View } from 'react-native'
import { CreditReportItem, CreditStatus } from '@/api/requests/reports'
import { formatCurrency } from '@/utils/numbers'
import { formatShortDate } from '@/utils/dates'
import { Badge, BadgeTone } from './Badge'
import { LineRow } from './LineRow'

const STATUS: Record<CreditStatus, { label: string; tone: BadgeTone }> = {
    PENDING: { label: 'Pendiente', tone: 'warning' },
    PARTIALLY_PAID: { label: 'Parcial', tone: 'primary' },
    PAID: { label: 'Pagado', tone: 'success' }
}

export const CreditCard = ({ credit }: { credit: CreditReportItem }) => {
    const status = STATUS[credit.status]
    const number = credit.saleNumber ?? credit.ticketNumber

    return (
        <View
            className="bg-card rounded-2xl border border-border p-4"
            style={{
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.04,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 2
            }}
        >
            <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center gap-2">
                    <Badge label="CRD" tone="primary" />
                    <Text className="text-foreground text-sm font-semibold">{number}</Text>
                </View>
                <Badge label={status.label} tone={status.tone} />
            </View>

            <Text className="text-foreground text-sm" numberOfLines={1}>
                {credit.customerName}
            </Text>
            <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                {credit.createdBy ? `por ${credit.createdBy} · ` : ''}
                {formatShortDate(credit.createdAt)}
            </Text>

            <View className="mt-2 pt-2 border-t border-border/60">
                <LineRow label="Total" value={formatCurrency(credit.totalAmount)} />
                <LineRow
                    label="Abonado"
                    value={formatCurrency(credit.paidAmount)}
                    tone={credit.paidAmount > 0 ? 'asset' : 'muted'}
                />
                <LineRow
                    label="Saldo"
                    value={formatCurrency(credit.balance)}
                    tone={credit.balance > 0 ? 'liability' : 'asset'}
                    bold
                />
            </View>
        </View>
    )
}
