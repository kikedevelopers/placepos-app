import { ReactNode } from 'react'
import { Text, View } from 'react-native'
import { CalendarClock, LucideIcon, Receipt, TrendingUp, User } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'
import { formatDateTime } from '@/utils/dates'

const MetaRow = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) => (
    <View className="flex-row items-center justify-between gap-3 py-1">
        <View className="flex-row items-center gap-1.5">
            <Icon size={12} color="hsl(215, 16%, 55%)" strokeWidth={2} />
            <Text className="text-muted-foreground text-xs">{label}</Text>
        </View>
        <Text className="text-foreground text-xs font-medium flex-1 text-right" numberOfLines={1}>
            {value}
        </Text>
    </View>
)

const MiniStat = ({
    label,
    value,
    icon: Icon,
    emerald
}: {
    label: string
    value: string
    icon?: LucideIcon
    emerald?: boolean
}) => (
    <View
        className="flex-1 rounded-xl border p-3"
        style={
            emerald
                ? { borderColor: 'hsla(158, 64%, 38%, 0.25)', backgroundColor: 'hsla(158, 64%, 38%, 0.06)' }
                : { borderColor: 'hsla(215, 16%, 47%, 0.18)', backgroundColor: 'hsla(215, 16%, 47%, 0.05)' }
        }
    >
        <View className="flex-row items-center gap-1">
            {Icon ? <Icon size={12} color={emerald ? 'hsl(158, 64%, 34%)' : 'hsl(215, 16%, 50%)'} /> : null}
            <Text className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
            </Text>
        </View>
        <Text
            className="mt-1 text-base font-semibold tracking-tight tabular-nums"
            style={{ color: emerald ? 'hsl(158, 64%, 34%)' : undefined }}
        >
            {value}
        </Text>
    </View>
)

const Card = ({ children }: { children: ReactNode }) => (
    <View className="bg-card rounded-2xl border border-border p-4">{children}</View>
)

export const FinancialSummary = ({
    sale,
    canViewProfit
}: {
    sale: SaleDetail
    canViewProfit: boolean
}) => (
    <Card>
        <View className="flex-row items-center gap-2.5">
            <View
                className="h-8 w-8 rounded-xl items-center justify-center"
                style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
            >
                <Receipt size={16} color="hsl(217, 91%, 50%)" strokeWidth={2.2} />
            </View>
            <Text className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Resumen financiero
            </Text>
        </View>

        <Text className="mt-3 text-3xl font-bold tracking-tight tabular-nums text-foreground">
            {formatCurrency(sale.total)}
        </Text>

        {canViewProfit ? (
            <View className="mt-4 flex-row gap-3">
                <MiniStat label="Ganancia" value={formatCurrency(sale.profit)} icon={TrendingUp} emerald />
                <MiniStat label="Margen" value={`${sale.margin.toFixed(1)}%`} />
            </View>
        ) : null}

        <View className="mt-4 border-t border-border/60 pt-3 gap-1">
            <MetaRow icon={User} label="Registrado por" value={sale.createdBy || '—'} />
            <MetaRow icon={CalendarClock} label="Fecha y hora" value={formatDateTime(sale.createdAt)} />
        </View>
    </Card>
)
