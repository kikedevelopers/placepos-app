import { TextInput, View } from 'react-native'
import { Search } from 'lucide-react-native'

type SearchFieldProps = {
    value: string
    onChangeText: (text: string) => void
    placeholder: string
}

export const SearchField = ({ value, onChangeText, placeholder }: SearchFieldProps) => (
    <View className="flex-row items-center bg-card border border-border rounded-xl h-11 px-3">
        <Search size={16} color="hsl(215, 16%, 55%)" strokeWidth={2} />
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="hsl(215, 16%, 62%)"
            autoCapitalize="none"
            autoCorrect={false}
            selectionColor="hsl(217, 91%, 50%)"
            className="flex-1 text-foreground text-sm ml-2"
            style={{ paddingVertical: 0 }}
        />
    </View>
)
