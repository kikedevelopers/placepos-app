import { Text, View } from 'react-native'

export type BadgeTone = 'primary' | 'success' | 'warning' | 'destructive' | 'info' | 'muted'

const TONES: Record<BadgeTone, { text: string; bg: string }> = {
    primary: { text: 'text-primary', bg: 'hsla(217, 91%, 50%, 0.12)' },
    success: { text: 'text-success', bg: 'hsla(158, 64%, 38%, 0.12)' },
    warning: { text: 'text-warning', bg: 'hsla(32, 95%, 44%, 0.14)' },
    destructive: { text: 'text-destructive', bg: 'hsla(0, 84%, 55%, 0.12)' },
    info: { text: 'text-info', bg: 'hsla(199, 89%, 45%, 0.12)' },
    muted: { text: 'text-muted-foreground', bg: 'hsla(215, 16%, 47%, 0.12)' }
}

type BadgeProps = {
    label: string
    tone?: BadgeTone
}

export const Badge = ({ label, tone = 'muted' }: BadgeProps) => (
    <View className="rounded-full px-2 py-0.5" style={{ backgroundColor: TONES[tone].bg }}>
        <Text className={`text-[10px] font-semibold ${TONES[tone].text}`}>{label}</Text>
    </View>
)
