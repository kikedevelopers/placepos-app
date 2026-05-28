import { Text, View } from 'react-native'
import { Crown } from 'lucide-react-native'
import { CashierSummary } from '@/api/requests/dashboard'
import { formatCurrency } from '@/utils/numbers'
import { LineRow } from './LineRow'
import { Badge } from './Badge'

const initialsOf = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean)
    return parts.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('') || '?'
}

export const CashierCard = ({ cashier, rank }: { cashier: CashierSummary; rank: number }) => {
    const top = rank === 1

    return (
        <View
            className="bg-card rounded-2xl border border-border p-4"
            style={{
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.05,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 2
            }}
        >
            <View className="flex-row items-center gap-3">
                <View
                    className="w-11 h-11 rounded-full items-center justify-center"
                    style={{
                        backgroundColor: top ? 'hsla(32, 95%, 44%, 0.15)' : 'hsla(217, 91%, 50%, 0.12)'
                    }}
                >
                    <Text className={`font-bold text-sm ${top ? 'text-warning' : 'text-primary'}`}>
                        {initialsOf(cashier.userName)}
                    </Text>
                </View>
                <View className="flex-1">
                    <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                        {cashier.userName}
                    </Text>
                    <Text className="text-muted-foreground text-[11px]">
                        {cashier.salesCount} venta(s) emitida(s)
                    </Text>
                </View>
                <View className="flex-row items-center gap-1">
                    {top ? <Crown size={14} color="hsl(32, 95%, 44%)" /> : null}
                    <Badge label={`#${rank}`} tone={top ? 'warning' : 'muted'} />
                </View>
            </View>

            <View className="mt-3 pt-3 border-t border-border/60">
                <Text className="text-[11px] text-muted-foreground">Total recaudado</Text>
                <Text className="text-xl font-bold text-foreground" numberOfLines={1}>
                    {formatCurrency(cashier.totalCollected)}
                </Text>
            </View>

            <View className="flex-row gap-3 mt-3">
                <View className="flex-1 rounded-xl bg-secondary/40 border border-border p-3">
                    <Text className="text-[11px] text-muted-foreground">Ganancia</Text>
                    <Text
                        className={`text-sm font-bold ${cashier.profit >= 0 ? 'text-success' : 'text-destructive'}`}
                    >
                        {formatCurrency(cashier.profit)}
                    </Text>
                    <Text className="text-[10px] text-muted-foreground/70 mt-0.5">
                        {cashier.margin.toFixed(1)}% margen
                    </Text>
                </View>
                <View className="flex-1 rounded-xl bg-secondary/40 border border-border p-3">
                    <Text className="text-[11px] text-muted-foreground">Excedente</Text>
                    <Text
                        className={`text-sm font-bold ${cashier.surplus >= 0 ? 'text-info' : 'text-destructive'}`}
                    >
                        {formatCurrency(cashier.surplus)}
                    </Text>
                    <Text className="text-[10px] text-muted-foreground/70 mt-0.5">Reinversión</Text>
                </View>
            </View>

            <View className="mt-3 pt-2 border-t border-border/60">
                <Text
                    className="text-[11px] uppercase text-muted-foreground/70 mb-1"
                    style={{ letterSpacing: 1 }}
                >
                    Desglose
                </Text>
                <LineRow label="Efectivo" value={formatCurrency(cashier.cashSales)} tone="asset" />
                <LineRow label="Consignación" value={formatCurrency(cashier.transferSales)} tone="info" />
                {cashier.creditPaymentsCash > 0 ? (
                    <LineRow
                        label="Abonos en efectivo"
                        value={formatCurrency(cashier.creditPaymentsCash)}
                        indent
                    />
                ) : null}
                {cashier.creditPaymentsTransfer > 0 ? (
                    <LineRow
                        label="Abonos por consignación"
                        value={formatCurrency(cashier.creditPaymentsTransfer)}
                        indent
                    />
                ) : null}
                {cashier.newCredits.count > 0 ? (
                    <LineRow
                        label={`Créditos generados (${cashier.newCredits.count})`}
                        value={formatCurrency(cashier.newCredits.total)}
                        tone="warning"
                        hint="No entran al recaudo"
                    />
                ) : null}
            </View>
        </View>
    )
}
