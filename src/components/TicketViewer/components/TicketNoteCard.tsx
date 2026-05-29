import { Text, View } from 'react-native'
import { StickyNote } from 'lucide-react-native'

export const TicketNoteCard = ({ note }: { note: string }) => (
    <View
        className="rounded-2xl border p-4"
        style={{
            backgroundColor: 'hsla(32, 95%, 44%, 0.07)',
            borderColor: 'hsla(32, 95%, 44%, 0.26)'
        }}
    >
        <View className="flex-row items-center gap-2.5 mb-2">
            <View
                className="h-8 w-8 rounded-xl items-center justify-center"
                style={{ backgroundColor: 'hsla(32, 95%, 44%, 0.14)' }}
            >
                <StickyNote size={16} color="hsl(32, 95%, 40%)" strokeWidth={2.2} />
            </View>
            <Text className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Nota del pedido
            </Text>
        </View>
        <Text className="text-foreground text-sm leading-relaxed">{note}</Text>
    </View>
)
