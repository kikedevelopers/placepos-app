import { Text, View } from 'react-native'
import { Truck } from 'lucide-react-native'
import { Purchase } from '@/api/requests/purchases'
import { formatCurrency } from '@/utils/numbers'
import { formatShortDate } from '@/utils/dates'

export const PurchaseCard = ({ purchase }: { purchase: Purchase }) => {
    const balance = purchase.credit?.balance ?? 0
    const paid = balance <= 0
    const received = purchase.status === 'RECEIVED'
    const meta = [
        `COMP ${purchase.purchase_number}`,
        formatShortDate(purchase.created_at),
        purchase.created_by
    ]
        .filter(Boolean)
        .join(' · ')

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
            <View className="flex-row items-center gap-3 mb-2">
                <View
                    className="w-10 h-10 rounded-xl items-center justify-center"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                >
                    <Truck size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                </View>
                <View className="flex-1">
                    <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                        {purchase.supplier_name}
                    </Text>
                    <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                        {meta}
                    </Text>
                </View>
                <View
                    className="rounded-full px-2 py-0.5"
                    style={{
                        backgroundColor: received
                            ? 'hsla(158, 64%, 38%, 0.12)'
                            : 'hsla(32, 95%, 44%, 0.14)'
                    }}
                >
                    <Text
                        className={`text-[10px] font-semibold ${received ? 'text-success' : 'text-warning'}`}
                    >
                        {received ? 'Recibido' : 'Pendiente'}
                    </Text>
                </View>
            </View>

            <View className="flex-row items-end justify-between pt-2 border-t border-border/60">
                <View>
                    <Text className="text-[11px] text-muted-foreground">Total</Text>
                    <Text className="text-sm font-semibold text-foreground">
                        {formatCurrency(purchase.total)}
                    </Text>
                </View>
                <View className="items-end">
                    <Text className="text-[11px] text-muted-foreground">Saldo</Text>
                    {paid ? (
                        <Text className="text-sm font-bold text-success">Pagada</Text>
                    ) : (
                        <Text className="text-sm font-bold text-destructive">
                            {formatCurrency(balance)}
                        </Text>
                    )}
                </View>
            </View>
        </View>
    )
}
