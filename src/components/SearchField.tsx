import { Pressable, TextInput, View } from 'react-native'
import { Search, X } from 'lucide-react-native'

type SearchFieldProps = {
    value: string
    onChangeText: (text: string) => void
    placeholder: string
}

export const SearchField = ({ value, onChangeText, placeholder }: SearchFieldProps) => (
    <View className="flex-row items-center bg-card border border-border rounded-full h-11 px-4">
        <Search size={16} color="hsl(215, 16%, 55%)" strokeWidth={2} />
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="hsl(215, 16%, 62%)"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            selectionColor="hsl(217, 91%, 50%)"
            className="flex-1 text-foreground text-sm ml-2"
            style={{ paddingVertical: 0 }}
        />
        {value ? (
            <Pressable onPress={() => onChangeText('')} hitSlop={8} className="ml-1 active:opacity-60">
                <X size={16} color="hsl(215, 16%, 55%)" />
            </Pressable>
        ) : null}
    </View>
)
