import { ReactNode } from 'react'
import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'

export type Accent = 'primary' | 'success' | 'warning' | 'info' | 'destructive'

const ACCENT: Record<Accent, { fg: string; bg: string }> = {
    primary: { fg: 'hsl(217, 91%, 50%)', bg: 'hsla(217, 91%, 50%, 0.12)' },
    success: { fg: 'hsl(158, 64%, 38%)', bg: 'hsla(158, 64%, 38%, 0.12)' },
    warning: { fg: 'hsl(32, 95%, 44%)', bg: 'hsla(32, 95%, 44%, 0.14)' },
    info: { fg: 'hsl(199, 89%, 45%)', bg: 'hsla(199, 89%, 45%, 0.12)' },
    destructive: { fg: 'hsl(0, 84%, 55%)', bg: 'hsla(0, 84%, 55%, 0.12)' }
}

type SectionBlockProps = {
    icon: LucideIcon
    title: string
    subtitle?: string
    accent?: Accent
    right?: ReactNode
    children: ReactNode
}

export const SectionBlock = ({
    icon: Icon,
    title,
    subtitle,
    accent = 'primary',
    right,
    children
}: SectionBlockProps) => (
    <View
        className="bg-card rounded-2xl border border-border overflow-hidden"
        style={{
            shadowColor: 'hsl(222, 47%, 11%)',
            shadowOpacity: 0.05,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 6 },
            elevation: 2
        }}
    >
        <View className="flex-row items-center gap-2.5 px-4 py-3 border-b border-border/60">
            <View
                className="w-8 h-8 rounded-lg items-center justify-center"
                style={{ backgroundColor: ACCENT[accent].bg }}
            >
                <Icon size={16} color={ACCENT[accent].fg} strokeWidth={2} />
            </View>
            <View className="flex-1">
                <Text className="text-foreground text-sm font-semibold">{title}</Text>
                {subtitle ? (
                    <Text className="text-muted-foreground text-[11px] mt-0.5">{subtitle}</Text>
                ) : null}
            </View>
            {right}
        </View>
        <View className="px-4 py-3">{children}</View>
    </View>
)
