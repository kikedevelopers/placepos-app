import { ScrollView, Share, Text, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Share2, TrendingUp, X } from 'lucide-react-native'
import { FadeInUp } from '@/components/FadeInUp'
import { PressableScale } from '@/components/PressableScale'
import { PrimaryButton } from '@/components/PrimaryButton'
import { ScreenState } from '@/components/ScreenState'
import { useProfile } from '@/hooks/useProfile'
import type { SaleDetail } from '@/api/requests/sales'
import { getErrorMessage } from '@/utils/errors'
import { formatCurrency } from '@/utils/numbers'
import { buildReceipt } from '@/utils/receipt'
import { useSaleDetail } from './useSaleDetail'
import { TicketReceipt } from './components/TicketReceipt'
import { TicketPayments } from './components/TicketPayments'
import { TicketCreditCard } from './components/TicketCreditCard'
import { TicketNoteCard } from './components/TicketNoteCard'
import { InfoSection } from './components/InfoSection'

type Tone = { fg: string; bg: string }
const TONE = {
    success: { fg: 'hsl(158, 64%, 34%)', bg: 'hsla(158, 64%, 38%, 0.14)' },
    warning: { fg: 'hsl(32, 95%, 40%)', bg: 'hsla(32, 95%, 44%, 0.16)' },
    destructive: { fg: 'hsl(0, 74%, 48%)', bg: 'hsla(0, 84%, 55%, 0.14)' }
} satisfies Record<string, Tone>

type Chip = { label: string; tone: Tone }

const statusChips = (sale: SaleDetail): Chip[] => {
    const isOrder = sale.ticketType === 'ORDER'
    const chips: Chip[] = [
        isOrder ? { label: 'Pedido', tone: TONE.warning } : { label: 'Venta', tone: TONE.success }
    ]
    const credit = sale.credit
    if (credit && credit.status !== 'PAID' && credit.balance > 0) {
        const overdue = credit.dueDate ? new Date(credit.dueDate) < new Date() : false
        chips.push({
            label: overdue ? 'Vencida' : credit.status === 'PARTIAL' ? 'Abono parcial' : 'Por cobrar',
            tone: overdue ? TONE.destructive : TONE.warning
        })
    } else if (sale.ticketType === 'SALE') {
        chips.push({ label: 'Pagada', tone: TONE.success })
    }
    return chips
}

const StatusChip = ({ chip }: { chip: Chip }) => (
    <View
        className="flex-row items-center gap-1.5 rounded-full px-3 py-1"
        style={{ backgroundColor: chip.tone.bg }}
    >
        <View className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: chip.tone.fg }} />
        <Text className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: chip.tone.fg }}>
            {chip.label}
        </Text>
    </View>
)

const ProfitRow = ({ label, value, tone }: { label: string; value: string; tone?: string }) => (
    <View className="flex-row items-center justify-between py-1.5">
        <Text className="text-muted-foreground text-sm">{label}</Text>
        <Text className="text-sm font-semibold tabular-nums" style={tone ? { color: tone } : undefined}>
            {value}
        </Text>
    </View>
)

const TopBar = ({ onClose }: { onClose: () => void }) => (
    <View className="flex-row items-center justify-between px-5 pt-3 pb-2">
        <View className="h-1 w-9 rounded-full bg-border" />
        <PressableScale
            onPress={onClose}
            hitSlop={10}
            accessibilityLabel="Cerrar"
            className="h-9 w-9 items-center justify-center rounded-full bg-card border border-border"
            containerStyle={{
                shadowColor: '#000',
                shadowOpacity: 0.08,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 }
            }}
        >
            <X size={18} color="hsl(215, 16%, 40%)" strokeWidth={2.2} />
        </PressableScale>
    </View>
)

export const TicketViewerContent = ({
    ticketId,
    onClose
}: {
    ticketId: number | null
    onClose: () => void
}) => {
    const insets = useSafeAreaInsets()
    const scheme = useColorScheme()
    const desk = scheme === 'dark' ? 'hsl(222, 47%, 9%)' : 'hsl(214, 22%, 92%)'

    const { data: sale, isLoading, isError, error } = useSaleDetail(ticketId)
    const { data: profile } = useProfile()
    const company = profile?.payload?.company_profile?.primary ?? null

    const share = async () => {
        if (!sale) return
        try {
            await Share.share({ message: buildReceipt(sale, company?.name ?? '') })
        } catch {
            // El usuario canceló o el share no está disponible; sin acción.
        }
    }

    if (isLoading || (!sale && !isError)) {
        return (
            <View className="flex-1" style={{ backgroundColor: desk }}>
                <TopBar onClose={onClose} />
                <ScreenState kind="loading" />
            </View>
        )
    }

    if (isError || !sale) {
        return (
            <View className="flex-1" style={{ backgroundColor: desk }}>
                <TopBar onClose={onClose} />
                <ScreenState kind="error" message={getErrorMessage(error)} />
            </View>
        )
    }

    const chips = statusChips(sale)
    const positiveProfit = sale.profit >= 0

    return (
        <View className="flex-1" style={{ backgroundColor: desk }}>
            <TopBar onClose={onClose} />

            <ScrollView contentContainerClassName="px-4 pb-4 gap-3.5" showsVerticalScrollIndicator={false}>
                <View className="flex-row flex-wrap justify-center gap-2 pt-1 pb-1">
                    {chips.map((chip) => (
                        <StatusChip key={chip.label} chip={chip} />
                    ))}
                </View>

                {/* El recibo: protagonista, "papel" con sombra premium. */}
                <FadeInUp index={0}>
                    <View
                        className="rounded-2xl overflow-hidden"
                        style={{
                            shadowColor: '#0f172a',
                            shadowOpacity: 0.16,
                            shadowRadius: 24,
                            shadowOffset: { width: 0, height: 12 },
                            elevation: 8
                        }}
                    >
                        <TicketReceipt sale={sale} company={company} />
                    </View>
                </FadeInUp>

                {/* Detalles de gestión (no van en el papel del recibo). */}
                <FadeInUp index={1}>
                    <InfoSection
                        title="Rentabilidad"
                        icon={TrendingUp}
                        iconColor="hsl(258, 70%, 56%)"
                        iconBg="hsla(258, 70%, 56%, 0.12)"
                    >
                        <ProfitRow label="Costo" value={formatCurrency(sale.cost)} />
                        <ProfitRow
                            label="Ganancia"
                            value={`${formatCurrency(sale.profit)} · ${sale.margin.toFixed(1)}%`}
                            tone={positiveProfit ? 'hsl(158, 64%, 34%)' : 'hsl(0, 74%, 48%)'}
                        />
                    </InfoSection>
                </FadeInUp>

                {sale.payments.length > 0 ? (
                    <FadeInUp index={2}>
                        <TicketPayments sale={sale} />
                    </FadeInUp>
                ) : null}

                {sale.credit ? (
                    <FadeInUp index={3}>
                        <TicketCreditCard credit={sale.credit} />
                    </FadeInUp>
                ) : null}

                {sale.notes ? (
                    <FadeInUp index={4}>
                        <TicketNoteCard note={sale.notes} />
                    </FadeInUp>
                ) : null}
            </ScrollView>

            <View
                className="border-t border-border/70 px-5 pt-3 bg-card"
                style={{ paddingBottom: Math.max(insets.bottom, 12) }}
            >
                <PrimaryButton label="Compartir recibo" onPress={share} icon={Share2} />
            </View>
        </View>
    )
}
