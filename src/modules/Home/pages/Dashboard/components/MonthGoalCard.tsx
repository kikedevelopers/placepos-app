import { ActivityIndicator, Text, View } from 'react-native'
import { AlertTriangle, CheckCircle2, Target } from 'lucide-react-native'
import { formatCurrency } from '@/utils/numbers'
import { getErrorMessage } from '@/utils/errors'
import { useBreakEvenProgress } from '../hooks/useBreakEvenProgress'
import { DailyQuota } from './DailyQuota'
import { TONE_FILL, TONE_TEXT } from './goalTones'

const CARD =
    'rounded-2xl border border-border bg-card p-5'
const SHADOW = {
    shadowColor: 'hsl(222, 47%, 11%)',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3
}

export const MonthGoalCard = () => {
    const { isLoading, isError, error, data, derived } = useBreakEvenProgress()

    if (isLoading) {
        return (
            <View className={`${CARD} items-center justify-center min-h-[140px]`} style={SHADOW}>
                <ActivityIndicator color="hsl(217, 91%, 50%)" />
            </View>
        )
    }

    if (isError) {
        const message = getErrorMessage(error) ?? 'No se pudo cargar la meta del mes.'
        return (
            <View className={`${CARD} flex-row items-center gap-3`} style={SHADOW}>
                <AlertTriangle size={18} color="hsl(32, 95%, 44%)" strokeWidth={2} />
                <Text className="text-muted-foreground text-xs flex-1 leading-4">{message}</Text>
            </View>
        )
    }

    if (!data || !data.configured || !derived) {
        return (
            <View className={`${CARD} flex-row items-start gap-3`} style={SHADOW}>
                <View
                    className="w-10 h-10 rounded-xl items-center justify-center"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                >
                    <Target size={20} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                </View>
                <View className="flex-1">
                    <Text className="text-foreground text-sm font-semibold">
                        Punto de equilibrio sin configurar
                    </Text>
                    <Text className="text-muted-foreground text-xs mt-0.5 leading-4">
                        Configura tu punto de equilibrio en placepos para ver el progreso del mes.
                    </Text>
                </View>
            </View>
        )
    }

    const widthPct = Math.min(100, Math.max(0, derived.progressPct))

    return (
        <View className={CARD} style={SHADOW}>
            <View className="flex-row items-center gap-2.5 mb-5">
                <View
                    className="w-9 h-9 rounded-xl items-center justify-center"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.15)' }}
                >
                    <Target size={16} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                </View>
                <View>
                    <Text className="text-foreground text-sm font-semibold">Meta del mes</Text>
                    <Text className="text-muted-foreground text-xs mt-0.5">{derived.monthRange}</Text>
                </View>
            </View>

            <View className="flex-row items-end justify-between gap-3 mb-3">
                <View className="flex-row items-baseline gap-2 flex-1">
                    <Text className="text-2xl font-bold text-foreground" numberOfLines={1}>
                        {formatCurrency(data.monthRealProfit)}
                    </Text>
                    <Text className="text-xs text-muted-foreground" numberOfLines={1}>
                        de {formatCurrency(data.breakEvenAmount)}
                    </Text>
                </View>
                <Text className={`text-lg font-bold ${TONE_TEXT[derived.tone]}`}>
                    {derived.progressLabel}
                </Text>
            </View>

            <View className="h-3 w-full overflow-hidden rounded-full bg-secondary">
                <View
                    style={{ width: `${widthPct}%`, backgroundColor: TONE_FILL[derived.tone] }}
                    className="h-full rounded-full"
                />
            </View>

            {derived.isReached ? (
                <View
                    className="flex-row items-center gap-2 rounded-lg px-3 py-2 mt-3"
                    style={{
                        backgroundColor: 'hsla(158, 64%, 38%, 0.10)',
                        borderWidth: 1,
                        borderColor: 'hsla(158, 64%, 38%, 0.30)'
                    }}
                >
                    <CheckCircle2 size={16} color="hsl(158, 64%, 38%)" strokeWidth={2} />
                    <Text className="text-success text-xs font-semibold flex-1">
                        Meta superada · Excedente {formatCurrency(derived.surplus)}
                    </Text>
                </View>
            ) : (
                <Text className="text-xs text-muted-foreground mt-3">
                    Faltan{' '}
                    <Text className="font-semibold text-foreground">
                        {formatCurrency(derived.deficit)}
                    </Text>{' '}
                    para alcanzar la meta del mes.
                </Text>
            )}

            <DailyQuota
                dailyTarget={data.dailyTarget}
                dayRealProfit={data.dayRealProfit}
                tone={derived.dayTone}
                progressPct={derived.dayProgressPct}
                deficit={derived.dayDeficit}
                surplus={derived.daySurplus}
                isReached={derived.dayIsReached}
            />
        </View>
    )
}
