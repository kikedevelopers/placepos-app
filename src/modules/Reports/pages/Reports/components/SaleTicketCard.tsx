import { Text, View } from 'react-native'
import { Ban, ChevronRight } from 'lucide-react-native'
import { SalesReportTicket } from '@/api/requests/reports'
import { PressableScale } from '@/components/PressableScale'
import { useTicketViewer } from '@/components/TicketViewer'
import { formatCurrency } from '@/utils/numbers'
import { formatDateTime } from '@/utils/dates'
import { Badge, BadgeTone } from './Badge'

const ticketBadge = (ticket: SalesReportTicket): { label: string; tone: BadgeTone } => {
    if (ticket.rowType === 'NOTE') {
        return ticket.noteType === 'CREDIT'
            ? { label: 'NC', tone: 'warning' }
            : { label: 'ND', tone: 'primary' }
    }
    return ticket.ticketType === 'ORDER'
        ? { label: 'PED', tone: 'warning' }
        : { label: 'VEN', tone: 'success' }
}

export const SaleTicketCard = ({ ticket }: { ticket: SalesReportTicket }) => {
    const openTicket = useTicketViewer((s) => s.open)
    const badge = ticketBadge(ticket)
    const number =
        ticket.rowType === 'NOTE' ? ticket.noteNumber : ticket.saleNumber ?? ticket.ticketNumber

    // Una fila de tipo NOTE abre el detalle de su factura padre; una INVOICE
    // abre la suya. Sin id de factura no hay nada que mostrar.
    const invoiceId = ticket.rowType === 'NOTE' ? ticket.parentInvoiceId : ticket.id

    const handlePress = () => {
        if (invoiceId != null) openTicket(invoiceId)
    }

    return (
        <PressableScale
            onPress={handlePress}
            disabled={invoiceId == null}
            accessibilityLabel={`Ver detalle del ticket ${number ?? ''}`}
            containerStyle={{
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.04,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 2
            }}
        >
            <View className="bg-card rounded-2xl border border-border p-4">
                <View className="flex-row items-center justify-between mb-2">
                    <View className="flex-row items-center gap-2">
                        <Badge label={badge.label} tone={badge.tone} />
                        <Text className="text-foreground text-sm font-semibold">{number ?? '—'}</Text>
                        {ticket.isDeleted ? <Ban size={13} color="hsl(0, 84%, 55%)" /> : null}
                    </View>
                    <Text className="text-muted-foreground text-[11px]">
                        {formatDateTime(ticket.createdAt)}
                    </Text>
                </View>

                <Text className="text-foreground text-sm" numberOfLines={1}>
                    {ticket.customerName}
                </Text>
                <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                    {ticket.createdBy ? `por ${ticket.createdBy} · ` : ''}
                    {ticket.isCredit ? 'Crédito' : 'Contado'}
                </Text>

                <View className="flex-row items-end justify-between mt-3 pt-3 border-t border-border/60">
                    <View>
                        <Text className="text-[11px] text-muted-foreground">Ganancia</Text>
                        <Text
                            className={`text-xs font-semibold ${ticket.profit >= 0 ? 'text-success' : 'text-destructive'}`}
                        >
                            {formatCurrency(ticket.profit)} · {ticket.margin.toFixed(1)}%
                        </Text>
                    </View>
                    <View className="flex-row items-center gap-1.5">
                        <Text
                            className={`text-base font-bold ${ticket.isDeleted ? 'text-destructive line-through' : 'text-foreground'}`}
                        >
                            {formatCurrency(ticket.consolidatedTotal)}
                        </Text>
                        {invoiceId != null ? (
                            <ChevronRight size={16} color="hsl(215, 16%, 65%)" />
                        ) : null}
                    </View>
                </View>
            </View>
        </PressableScale>
    )
}
