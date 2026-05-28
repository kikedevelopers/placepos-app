import { Text, View } from 'react-native'
import { formatCurrency } from '@/utils/numbers'

type Tone = 'asset' | 'liability' | 'neutral'

type SummaryRowProps = {
    label: string
    value: number
    tone?: Tone
    indent?: boolean
}

const TONE_CLASS: Record<Tone, string> = {
    asset: 'text-success',
    liability: 'text-destructive',
    neutral: 'text-foreground'
}

export const SummaryRow = ({ label, value, tone = 'neutral', indent = false }: SummaryRowProps) => (
    <View className={`flex-row items-center justify-between px-3 py-2 ${indent ? 'pl-6' : ''}`}>
        <Text
            className={`text-xs ${indent ? 'text-muted-foreground/70' : 'text-muted-foreground'}`}
        >
            {label}
        </Text>
        <Text className={`text-sm font-semibold ${TONE_CLASS[tone]}`}>{formatCurrency(value)}</Text>
    </View>
)
