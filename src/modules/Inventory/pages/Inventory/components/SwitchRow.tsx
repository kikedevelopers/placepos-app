import { Switch, Text, View } from 'react-native'

type SwitchRowProps = {
    label: string
    description?: string
    value: boolean
    onValueChange: (value: boolean) => void
}

export const SwitchRow = ({ label, description, value, onValueChange }: SwitchRowProps) => (
    <View className="flex-row items-center justify-between bg-card border border-border rounded-2xl px-4 py-3">
        <View className="flex-1 pr-3">
            <Text className="text-foreground text-sm font-medium">{label}</Text>
            {description ? (
                <Text className="text-muted-foreground text-[11px] mt-0.5">{description}</Text>
            ) : null}
        </View>
        <Switch
            value={value}
            onValueChange={onValueChange}
            trackColor={{ true: 'hsl(217, 91%, 50%)', false: 'hsl(214, 32%, 85%)' }}
            thumbColor="#ffffff"
            ios_backgroundColor="hsl(214, 32%, 85%)"
        />
    </View>
)
