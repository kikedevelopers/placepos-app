import { Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Receipt, ShoppingCart, User } from 'lucide-react-native'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency } from '@/utils/numbers'

// Gradiente de marca según el tipo de documento. Blanco sobre color = premium.
const SALE_GRADIENT = ['hsl(213, 94%, 57%)', 'hsl(221, 83%, 47%)'] as const
const ORDER_GRADIENT = ['hsl(38, 95%, 53%)', 'hsl(28, 92%, 46%)'] as const

const GLASS = 'rgba(255, 255, 255, 0.16)'
const GLASS_BORDER = 'rgba(255, 255, 255, 0.28)'

type Pill = { label: string; dot: string | null }

const paymentPill = (sale: SaleDetail): Pill => {
    const credit = sale.credit
    if (!credit || credit.status === 'PAID' || credit.balance <= 0) {
        return { label: 'Pagada', dot: 'hsl(150, 80%, 60%)' }
    }
    const overdue = credit.dueDate ? new Date(credit.dueDate) < new Date() : false
    if (overdue) return { label: 'Vencida', dot: 'hsl(0, 90%, 68%)' }
    return {
        label: credit.status === 'PARTIAL' ? 'Abono parcial' : 'Por cobrar',
        dot: 'hsl(45, 95%, 62%)'
    }
}

const GlassPill = ({ pill }: { pill: Pill }) => (
    <View
        className="flex-row items-center gap-1.5 rounded-full px-3 py-1.5"
        style={{ backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER }}
    >
        {pill.dot ? (
            <View className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: pill.dot }} />
        ) : null}
        <Text className="text-[11px] font-bold uppercase tracking-wide" style={{ color: '#ffffff' }}>
            {pill.label}
        </Text>
    </View>
)

export const TicketHero = ({ sale }: { sale: SaleDetail }) => {
    const isOrder = sale.ticketType === 'ORDER'
    const Icon = isOrder ? ShoppingCart : Receipt
    const gradient = isOrder ? ORDER_GRADIENT : SALE_GRADIENT
    const eyebrow = isOrder ? 'Pedido' : 'Venta'
    const number = sale.ticketType === 'SALE' && sale.saleNumber ? sale.saleNumber : sale.ticketNumber

    return (
        <LinearGradient
            colors={gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            // NativeWind NO aplica className a LinearGradient (igual que el resto
            // de LinearGradient del proyecto, el padding va por style en línea).
            style={{ paddingHorizontal: 24, paddingTop: 18, paddingBottom: 32 }}
        >
            {/* Handle de sheet (el botón cerrar es fijo, vive en el Content) */}
            <View className="items-center mb-6">
                <View className="h-1 w-10 rounded-full" style={{ backgroundColor: GLASS_BORDER }} />
            </View>

            {/* Ícono glass */}
            <View
                className="h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: GLASS, borderWidth: 1, borderColor: GLASS_BORDER }}
            >
                <Icon size={24} color="#ffffff" strokeWidth={2.2} />
            </View>

            {/* Eyebrow + monto (protagonista) */}
            <Text
                className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ color: 'rgba(255,255,255,0.75)' }}
            >
                {eyebrow} · N° {number}
            </Text>
            <Text
                className="mt-1 text-[34px] font-extrabold tracking-tight"
                style={{ color: '#ffffff' }}
                numberOfLines={1}
                adjustsFontSizeToFit
            >
                {formatCurrency(sale.total)}
            </Text>

            {/* Cliente */}
            <View className="mt-3 flex-row items-center gap-1.5">
                <User size={14} color="rgba(255,255,255,0.7)" />
                <Text
                    className="text-sm flex-1"
                    style={{ color: 'rgba(255,255,255,0.9)' }}
                    numberOfLines={1}
                >
                    {sale.customerName}
                </Text>
            </View>

            {/* Estado */}
            {sale.ticketType === 'SALE' ? (
                <View className="mt-5 flex-row flex-wrap items-center gap-2">
                    <GlassPill pill={paymentPill(sale)} />
                </View>
            ) : null}
        </LinearGradient>
    )
}
