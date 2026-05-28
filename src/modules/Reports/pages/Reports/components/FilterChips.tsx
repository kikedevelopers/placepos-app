import { Pressable, Text, View } from 'react-native'

type Option<T extends string> = { id: T; label: string }

type FilterChipsProps<T extends string> = {
    options: readonly Option<T>[]
    value: T
    onChange: (value: T) => void
}

export function FilterChips<T extends string>({ options, value, onChange }: FilterChipsProps<T>) {
    return (
        <View className="flex-row flex-wrap gap-2">
            {options.map((option) => {
                const active = option.id === value
                return (
                    <Pressable
                        key={option.id}
                        onPress={() => onChange(option.id)}
                        className="active:opacity-80"
                    >
                        <View
                            className={`rounded-full px-3.5 py-1.5 border ${active ? 'border-transparent' : 'border-border bg-card'}`}
                            style={active ? { backgroundColor: 'hsl(217, 91%, 50%)' } : undefined}
                        >
                            <Text
                                className={`text-xs font-semibold ${active ? 'text-white' : 'text-muted-foreground'}`}
                            >
                                {option.label}
                            </Text>
                        </View>
                    </Pressable>
                )
            })}
        </View>
    )
}
