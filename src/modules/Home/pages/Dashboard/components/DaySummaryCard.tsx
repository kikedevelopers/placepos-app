import { ActivityIndicator, Text, View } from 'react-native'
import { AlertTriangle, BarChart3 } from 'lucide-react-native'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { useTodaySummary } from '@/hooks/useTodaySummary'
import { SummaryRow } from './SummaryRow'

const CARD = 'rounded-2xl border border-border bg-card p-5'
const SHADOW = {
    shadowColor: 'hsl(222, 47%, 11%)',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
}
const SECTION = 'text-[11px] uppercase text-muted-foreground/70 mb-2'

export const DaySummaryCard = () => {
    const { isLoading, isError, error, data: today } = useTodaySummary()

    if (isLoading) {
        return (
            <View className={`${CARD} items-center justify-center min-h-[200px]`} style={SHADOW}>
                <ActivityIndicator color="hsl(217, 91%, 50%)" />
            </View>
        )
    }

    if (isError || !today) {
        const message = getErrorMessage(error) ?? 'No se pudo cargar el resumen de ventas del día.'
        return (
            <View className={`${CARD} flex-row items-center gap-3`} style={SHADOW}>
                <AlertTriangle size={18} color="hsl(32, 95%, 44%)" strokeWidth={2} />
                <Text className="text-muted-foreground text-xs flex-1 leading-4">{message}</Text>
            </View>
        )
    }

    return (
        <View className={CARD} style={SHADOW}>
            <View className="flex-row items-center justify-between gap-3 mb-4">
                <View className="flex-row items-center gap-2.5 flex-1">
                    <View
                        className="w-9 h-9 rounded-xl items-center justify-center"
                        style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.15)' }}
                    >
                        <BarChart3 size={16} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                    </View>
                    <View className="flex-1">
                        <Text className="text-foreground text-sm font-semibold">
                            Resumen de ventas del día
                        </Text>
                        <Text className="text-muted-foreground text-xs mt-0.5">
                            Recaudo, reinversión y ganancia
                        </Text>
                    </View>
                </View>
                <View
                    className="rounded-full px-2.5 py-1"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.10)' }}
                >
                    <Text className="text-primary text-[11px] font-semibold">
                        {today.salesCount} {today.salesCount === 1 ? 'venta' : 'ventas'}
                    </Text>
                </View>
            </View>

            <SummaryRow label="Ventas en efectivo" value={today.cashSales} tone="asset" />
            <SummaryRow label="Consignaciones" value={today.transferSales} tone="asset" />
            <SummaryRow label="Recaudo de créditos" value={today.creditPaymentsTotal} tone="asset" />
            <SummaryRow label="Abonos en efectivo" value={today.creditPaymentsCash} indent />
            <SummaryRow label="Abonos en consignación" value={today.creditPaymentsTransfer} indent />

            <View
                className="flex-row items-center justify-between rounded-lg px-3 py-2.5 mt-2"
                style={{
                    backgroundColor: 'hsla(217, 91%, 50%, 0.10)',
                    borderWidth: 1,
                    borderColor: 'hsla(217, 91%, 50%, 0.30)'
                }}
            >
                <Text className="text-xs font-semibold text-foreground">Total recaudado</Text>
                <Text className="text-sm font-bold text-primary">
                    {formatCurrency(today.totalCollected)}
                </Text>
            </View>

            <View className="mt-5 pt-4 border-t border-border/60">
                <Text className={SECTION} style={{ letterSpacing: 1 }}>
                    Reinversión
                </Text>
                <SummaryRow label="Ganancia del día" value={today.profit} tone="liability" />
                <View className="flex-row items-center justify-between px-3 py-3 border-t border-border/60 mt-2">
                    <Text className="text-xs font-semibold text-foreground">
                        Excedente (reinversión)
                    </Text>
                    <Text
                        className={`text-sm font-bold ${today.surplus >= 0 ? 'text-info' : 'text-destructive'}`}
                    >
                        {formatCurrency(today.surplus)}
                    </Text>
                </View>
                <Text className="text-[10px] text-muted-foreground/70 mt-2 italic">
                    Costo de los productos vendidos. Se reinvierte para reponer inventario.
                </Text>
            </View>

            <View className="mt-5 pt-4 border-t border-border/60">
                <Text className={SECTION} style={{ letterSpacing: 1 }}>
                    Ganancia real
                </Text>
                <SummaryRow label="Ganancia del día" value={today.profit} tone="asset" />
                <SummaryRow label="Gastos del día" value={today.expenses} tone="liability" />
                <View className="flex-row items-center justify-between px-3 py-3 border-t border-border/60 mt-2">
                    <Text className="text-xs font-semibold text-foreground">Ganancia real</Text>
                    <Text
                        className={`text-base font-bold ${today.realProfit >= 0 ? 'text-success' : 'text-destructive'}`}
                    >
                        {formatCurrency(today.realProfit)}
                    </Text>
                </View>
            </View>

            <View className="mt-5 pt-4 border-t border-border/60">
                <Text className={SECTION} style={{ letterSpacing: 1 }}>
                    Créditos del día
                </Text>
                <View
                    className="flex-row items-center justify-between rounded-lg px-3 py-2"
                    style={{
                        backgroundColor: 'hsla(32, 95%, 44%, 0.10)',
                        borderWidth: 1,
                        borderColor: 'hsla(32, 95%, 44%, 0.30)'
                    }}
                >
                    <Text className="text-xs text-foreground/80">
                        {today.newCredits.count}{' '}
                        {today.newCredits.count === 1 ? 'crédito generado' : 'créditos generados'}
                    </Text>
                    <Text className="text-sm font-semibold text-warning">
                        {formatCurrency(today.newCredits.total)}
                    </Text>
                </View>
                <Text className="text-[10px] text-muted-foreground/70 mt-2 italic">
                    No se incluyen en el ingreso neto (Pasivo: dinero por cobrar).
                </Text>
            </View>
        </View>
    )
}
