import { ActivityIndicator, Text, View } from 'react-native'
import { AlertTriangle, Inbox } from 'lucide-react-native'

type ScreenStateProps = {
    kind: 'loading' | 'error' | 'empty'
    message?: string
}

export const ScreenState = ({ kind, message }: ScreenStateProps) => {
    if (kind === 'loading') {
        return (
            <View className="items-center justify-center py-16">
                <ActivityIndicator color="hsl(217, 91%, 50%)" />
            </View>
        )
    }

    const isError = kind === 'error'
    const Icon = isError ? AlertTriangle : Inbox
    const color = isError ? 'hsl(32, 95%, 44%)' : 'hsl(215, 16%, 47%)'
    const bg = isError ? 'hsla(32, 95%, 44%, 0.10)' : 'hsla(215, 16%, 47%, 0.10)'
    const fallback = isError ? 'No se pudo cargar la información.' : 'Sin datos para mostrar.'

    return (
        <View className="items-center justify-center py-16 px-8">
            <View
                className="w-14 h-14 rounded-2xl items-center justify-center mb-3"
                style={{ backgroundColor: bg }}
            >
                <Icon size={26} color={color} strokeWidth={1.8} />
            </View>
            <Text className="text-muted-foreground text-sm text-center">{message ?? fallback}</Text>
        </View>
    )
}
