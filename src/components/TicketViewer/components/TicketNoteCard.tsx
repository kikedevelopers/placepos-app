import { Text, View } from 'react-native'
import { StickyNote } from 'lucide-react-native'
import { CollapsibleSection } from './CollapsibleSection'

export const TicketNoteCard = ({ note }: { note: string }) => (
    <CollapsibleSection
        title="Nota del pedido"
        subtitle={note}
        icon={StickyNote}
        iconColor="hsl(32, 95%, 40%)"
        iconBg="hsla(32, 95%, 44%, 0.14)"
        defaultOpen={false}
    >
        <View className="pt-1">
            <Text className="text-foreground text-sm leading-relaxed">{note}</Text>
        </View>
    </CollapsibleSection>
)
