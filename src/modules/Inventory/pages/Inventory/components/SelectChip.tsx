import { Pressable, Text, View } from 'react-native'

type SelectChipProps = {
    label: string
    active?: boolean
    dashed?: boolean
    onPress: () => void
}

export const SelectChip = ({ label, active = false, dashed = false, onPress }: SelectChipProps) => (
    <Pressable onPress={onPress} className="active:opacity-80">
        <View
            className={`rounded-full px-3 py-1.5 border ${active ? 'border-transparent' : 'border-border'} ${dashed ? 'border-dashed' : ''}`}
            style={{ backgroundColor: active ? 'hsl(217, 91%, 50%)' : 'hsl(0, 0%, 100%)' }}
        >
            <Text className={`text-xs font-medium ${active ? 'text-white' : 'text-muted-foreground'}`}>
                {label}
            </Text>
        </View>
    </Pressable>
)
