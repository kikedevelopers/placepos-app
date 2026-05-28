import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'

export type StatTint = 'primary' | 'success' | 'info' | 'warning' | 'destructive' | 'violet'

const TINTS: Record<StatTint, { fg: string; bg: string }> = {
    primary: { fg: 'hsl(217, 91%, 50%)', bg: 'hsla(217, 91%, 50%, 0.12)' },
    success: { fg: 'hsl(158, 64%, 38%)', bg: 'hsla(158, 64%, 38%, 0.12)' },
    info: { fg: 'hsl(199, 89%, 45%)', bg: 'hsla(199, 89%, 45%, 0.12)' },
    warning: { fg: 'hsl(32, 95%, 44%)', bg: 'hsla(32, 95%, 44%, 0.14)' },
    destructive: { fg: 'hsl(0, 84%, 55%)', bg: 'hsla(0, 84%, 55%, 0.12)' },
    violet: { fg: 'hsl(258, 80%, 60%)', bg: 'hsla(258, 80%, 60%, 0.12)' }
}

type ReportStatCardProps = {
    icon: LucideIcon
    label: string
    value: string
    description?: string
    tint?: StatTint
}

export const ReportStatCard = ({
    icon: Icon,
    label,
    value,
    description,
    tint = 'primary'
}: ReportStatCardProps) => {
    const c = TINTS[tint]

    return (
        <View
            className="flex-1 bg-card rounded-2xl p-4 border border-border"
            style={{
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.05,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 6 },
                elevation: 2
            }}
        >
            <View
                className="w-9 h-9 rounded-xl items-center justify-center mb-2.5"
                style={{ backgroundColor: c.bg }}
            >
                <Icon size={18} color={c.fg} strokeWidth={2} />
            </View>
            <Text className="text-foreground text-lg font-bold" numberOfLines={1} style={{ letterSpacing: -0.3 }}>
                {value}
            </Text>
            <Text className="text-muted-foreground text-xs mt-0.5" numberOfLines={1}>
                {label}
            </Text>
            {description ? (
                <Text className="text-muted-foreground/70 text-[11px] mt-1" numberOfLines={1}>
                    {description}
                </Text>
            ) : null}
        </View>
    )
}
