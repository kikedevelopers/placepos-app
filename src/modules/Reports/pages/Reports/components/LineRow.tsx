import { Text, View } from 'react-native'

export type RowTone =
    | 'asset'
    | 'liability'
    | 'neutral'
    | 'muted'
    | 'info'
    | 'warning'
    | 'primary'

const TONE_CLASS: Record<RowTone, string> = {
    asset: 'text-success',
    liability: 'text-destructive',
    neutral: 'text-foreground',
    muted: 'text-muted-foreground',
    info: 'text-info',
    warning: 'text-warning',
    primary: 'text-primary'
}

type LineRowProps = {
    label: string
    value: string
    tone?: RowTone
    bold?: boolean
    indent?: boolean
    hint?: string
}

export const LineRow = ({
    label,
    value,
    tone = 'neutral',
    bold = false,
    indent = false,
    hint
}: LineRowProps) => (
    <View className={`flex-row items-center justify-between py-2 ${indent ? 'pl-4' : ''}`}>
        <View className="flex-1 pr-3">
            <Text
                className={`text-xs ${indent ? 'text-muted-foreground/70' : 'text-muted-foreground'}`}
                numberOfLines={2}
            >
                {label}
            </Text>
            {hint ? (
                <Text className="text-[10px] text-muted-foreground/60 mt-0.5">{hint}</Text>
            ) : null}
        </View>
        <Text className={`text-sm ${bold ? 'font-bold' : 'font-semibold'} ${TONE_CLASS[tone]}`} numberOfLines={1}>
            {value}
        </Text>
    </View>
)
