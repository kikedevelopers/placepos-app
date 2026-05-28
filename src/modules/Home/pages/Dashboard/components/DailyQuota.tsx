import { Text, View } from 'react-native'
import { formatCurrency } from '@/utils/numbers'
import type { GoalTone } from '../hooks/useBreakEvenProgress'
import { TONE_BG, TONE_BORDER, TONE_FILL, TONE_ICON, TONE_TEXT } from './goalTones'

type DailyQuotaProps = {
    dailyTarget: number
    dayRealProfit: number
    tone: GoalTone
    progressPct: number
    deficit: number
    surplus: number
    isReached: boolean
}

export const DailyQuota = ({
    dailyTarget,
    dayRealProfit,
    tone,
    progressPct,
    deficit,
    surplus,
    isReached
}: DailyQuotaProps) => {
    const Icon = TONE_ICON[tone]

    return (
        <View className="mt-5 pt-4 border-t border-border/60">
            <Text
                className="text-[11px] uppercase text-muted-foreground/70 mb-3"
                style={{ letterSpacing: 1 }}
            >
                Hoy
            </Text>

            <View className="flex-row gap-3 mb-3">
                <View className="flex-1 rounded-xl border border-border bg-secondary/40 p-3">
                    <Text className="text-[11px] uppercase text-muted-foreground/80" style={{ letterSpacing: 0.5 }}>
                        Cuota diaria
                    </Text>
                    <Text className="text-base font-bold text-foreground mt-1">
                        {formatCurrency(dailyTarget)}
                    </Text>
                </View>
                <View className="flex-1 rounded-xl border border-border bg-secondary/40 p-3">
                    <Text className="text-[11px] uppercase text-muted-foreground/80" style={{ letterSpacing: 0.5 }}>
                        Ganancia real hoy
                    </Text>
                    <Text className="text-base font-bold text-foreground mt-1">
                        {formatCurrency(dayRealProfit)}
                    </Text>
                </View>
            </View>

            <View
                className="rounded-xl border p-3 flex-row items-center gap-3"
                style={{ backgroundColor: TONE_BG[tone], borderColor: TONE_BORDER[tone] }}
            >
                <Icon size={18} color={TONE_FILL[tone]} strokeWidth={2} />
                <View className="flex-1">
                    <Text
                        className={`text-[11px] uppercase font-semibold ${TONE_TEXT[tone]}`}
                        style={{ letterSpacing: 0.5 }}
                    >
                        {isReached ? '¡Meta lograda!' : 'Día en curso'}
                    </Text>
                    <Text className={`text-sm font-bold ${TONE_TEXT[tone]}`}>
                        {isReached
                            ? `+${formatCurrency(surplus)}`
                            : `${progressPct.toFixed(0)}% · ${formatCurrency(deficit)} restantes`}
                    </Text>
                </View>
            </View>
        </View>
    )
}
