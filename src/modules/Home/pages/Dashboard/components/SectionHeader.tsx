import { Text, View } from 'react-native'

type SectionHeaderProps = {
    title: string
    action?: string
}

export const SectionHeader = ({ title, action }: SectionHeaderProps) => (
    <View className="flex-row items-center justify-between mb-3">
        <Text className="text-foreground text-base font-semibold" style={{ letterSpacing: -0.2 }}>
            {title}
        </Text>
        {action ? <Text className="text-primary text-xs font-medium">{action}</Text> : null}
    </View>
)
