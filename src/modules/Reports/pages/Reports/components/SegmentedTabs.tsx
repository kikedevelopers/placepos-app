import { Pressable, Text, View } from 'react-native'

type SegmentedTabsProps = {
    tabs: string[]
    value: number
    onChange: (index: number) => void
}

export const SegmentedTabs = ({ tabs, value, onChange }: SegmentedTabsProps) => (
    <View className="flex-row bg-secondary rounded-full p-1">
        {tabs.map((tab, index) => {
            const active = index === value
            return (
                <Pressable
                    key={tab}
                    onPress={() => onChange(index)}
                    className="flex-1 active:opacity-80"
                >
                    <View
                        className={`items-center justify-center py-2 rounded-full ${active ? 'bg-card' : ''}`}
                        style={
                            active
                                ? {
                                      shadowColor: 'hsl(222, 47%, 11%)',
                                      shadowOpacity: 0.08,
                                      shadowRadius: 6,
                                      shadowOffset: { width: 0, height: 2 },
                                      elevation: 2
                                  }
                                : undefined
                        }
                    >
                        <Text
                            className={`text-xs font-semibold ${active ? 'text-foreground' : 'text-muted-foreground'}`}
                            numberOfLines={1}
                        >
                            {tab}
                        </Text>
                    </View>
                </Pressable>
            )
        })}
    </View>
)
