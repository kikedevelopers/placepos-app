import { Text, View } from 'react-native'
import { Scale } from 'lucide-react-native'
import { TodaySummary } from '@/api/requests/dashboard'
import { formatCurrency } from '@/utils/numbers'
import { SectionBlock } from './SectionBlock'
import { LineRow } from './LineRow'

const LABEL = 'text-[11px] uppercase text-muted-foreground/70 mb-1'

export const DcPatrimonial = ({ today }: { today: TodaySummary }) => (
    <SectionBlock
        icon={Scale}
        accent="primary"
        title="Descomposición patrimonial"
        subtitle="Reinversión y ganancia real"
    >
        <Text className={LABEL} style={{ letterSpacing: 1 }}>
            Reinversión
        </Text>
        <LineRow label="Total recaudado" value={formatCurrency(today.totalCollected)} tone="asset" />
        <LineRow label="Ganancia del día" value={formatCurrency(today.profit)} />
        <View className="border-t border-border/60 mt-1">
            <LineRow
                label="Excedente (reinversión)"
                value={formatCurrency(today.surplus)}
                tone={today.surplus >= 0 ? 'info' : 'liability'}
                bold
            />
        </View>

        <Text className={`${LABEL} mt-4`} style={{ letterSpacing: 1 }}>
            Ganancia real
        </Text>
        <LineRow label="Ganancia del día" value={formatCurrency(today.profit)} tone="asset" />
        <LineRow label="Gastos del día" value={formatCurrency(today.expenses)} tone="liability" />
        <View className="border-t border-border/60 mt-1">
            <LineRow
                label="Ganancia real"
                value={formatCurrency(today.realProfit)}
                tone={today.realProfit >= 0 ? 'asset' : 'liability'}
                bold
            />
        </View>
    </SectionBlock>
)
