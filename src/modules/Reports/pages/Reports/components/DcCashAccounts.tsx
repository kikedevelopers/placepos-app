import { Text, View } from 'react-native'
import { Landmark } from 'lucide-react-native'
import { TodaySummary } from '@/api/requests/dashboard'
import { formatCurrency } from '@/utils/numbers'
import { SectionBlock } from './SectionBlock'
import { LineRow } from './LineRow'
import { Badge } from './Badge'

const LABEL = 'text-[11px] uppercase text-muted-foreground/70 mb-1'

type Item = { key: string; name: string; balance: number }

const Group = ({ title, items, subtotal }: { title: string; items: Item[]; subtotal: number }) => {
    if (items.length === 0) return null
    return (
        <View className="mt-1">
            <Text className={LABEL} style={{ letterSpacing: 1 }}>
                {title}
            </Text>
            {items.map((item) => (
                <LineRow
                    key={item.key}
                    label={item.name}
                    value={formatCurrency(item.balance)}
                    tone={item.balance < 0 ? 'liability' : 'neutral'}
                />
            ))}
            <View className="border-t border-border/60">
                <LineRow label="Subtotal" value={formatCurrency(subtotal)} tone="muted" />
            </View>
        </View>
    )
}

export const DcCashAccounts = ({ today }: { today: TodaySummary }) => {
    const ca = today.cashAccounts

    return (
        <SectionBlock
            icon={Landmark}
            accent="primary"
            title="Saldos de cajas, bancos y billeteras"
            right={<Badge label={formatCurrency(ca.totals.grand)} tone="primary" />}
        >
            <Group
                title="Cajas registradoras"
                subtotal={ca.totals.cashRegisters}
                items={ca.cashRegisters.map((c) => ({
                    key: `c-${c.id}`,
                    name: c.userName,
                    balance: c.balance
                }))}
            />
            <Group
                title="Bancos"
                subtotal={ca.totals.banks}
                items={ca.banks.map((b) => ({ key: `b-${b.id}`, name: b.name, balance: b.balance }))}
            />
            <Group
                title="Billeteras"
                subtotal={ca.totals.wallets}
                items={ca.wallets.map((w) => ({
                    key: `w-${w.id}`,
                    name: w.name,
                    balance: w.balance
                }))}
            />
        </SectionBlock>
    )
}
