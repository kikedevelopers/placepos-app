import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'

type StatTileProps = {
    icon: LucideIcon
    label: string
    value: string
    bg: string
    fg: string
}

export const StatTile = ({ icon: Icon, label, value, bg, fg }: StatTileProps) => (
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
            style={{ backgroundColor: bg }}
        >
            <Icon size={18} color={fg} strokeWidth={2} />
        </View>
        <Text className="text-foreground text-base font-bold" numberOfLines={1}>
            {value}
        </Text>
        <Text className="text-muted-foreground text-xs mt-0.5" numberOfLines={1}>
            {label}
        </Text>
    </View>
)
