import { Text, View } from 'react-native'
import { LucideIcon } from 'lucide-react-native'
import { PressableScale } from '@/components'

type ActionTileProps = {
    icon: LucideIcon
    label: string
    onPress?: () => void
}

export const ActionTile = ({ icon: Icon, label, onPress }: ActionTileProps) => {
    return (
        <PressableScale onPress={onPress} containerStyle={{ flex: 1 }}>
            <View
                className="bg-card rounded-2xl px-3 py-4 border border-border items-center gap-2"
                style={{
                    shadowColor: 'hsl(222, 47%, 11%)',
                    shadowOpacity: 0.05,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: 2
                }}
            >
                <View
                    className="w-11 h-11 rounded-xl items-center justify-center"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                >
                    <Icon size={22} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                </View>
                <Text className="text-foreground text-xs font-medium" numberOfLines={1}>
                    {label}
                </Text>
            </View>
        </PressableScale>
    )
}
