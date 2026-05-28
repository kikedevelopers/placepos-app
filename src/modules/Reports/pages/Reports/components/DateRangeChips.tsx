import { Pressable, Text, View } from 'react-native'
import { daysAgoISO, monthStartISO, todayISO } from '@/utils/dates'

export type RangePreset = 'today' | '7d' | 'month'

const OPTIONS: { id: RangePreset; label: string }[] = [
    { id: 'today', label: 'Hoy' },
    { id: '7d', label: '7 días' },
    { id: 'month', label: 'Este mes' }
]

export const rangeForPreset = (preset: RangePreset): { dateFrom: string; dateTo: string } => {
    if (preset === '7d') return { dateFrom: daysAgoISO(6), dateTo: todayISO() }
    if (preset === 'month') return { dateFrom: monthStartISO(), dateTo: todayISO() }
    return { dateFrom: todayISO(), dateTo: todayISO() }
}

type DateRangeChipsProps = {
    value: RangePreset
    onChange: (preset: RangePreset) => void
}

export const DateRangeChips = ({ value, onChange }: DateRangeChipsProps) => (
    <View className="flex-row gap-2">
        {OPTIONS.map((option) => {
            const active = option.id === value
            return (
                <Pressable
                    key={option.id}
                    onPress={() => onChange(option.id)}
                    className="active:opacity-80"
                >
                    <View
                        className={`rounded-full px-3.5 py-1.5 border ${active ? 'border-transparent' : 'border-border bg-card'}`}
                        style={active ? { backgroundColor: 'hsl(217, 91%, 50%)' } : undefined}
                    >
                        <Text
                            className={`text-xs font-semibold ${active ? 'text-white' : 'text-muted-foreground'}`}
                        >
                            {option.label}
                        </Text>
                    </View>
                </Pressable>
            )
        })}
    </View>
)
