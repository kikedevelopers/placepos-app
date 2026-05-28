import { Modal, Pressable, Text, View } from 'react-native'
import { CheckCircle2 } from 'lucide-react-native'
import { PrimaryButton } from '@/components'

type PostActionDialogProps = {
    visible: boolean
    ticketNumber: string
    onCharge: () => void
    onClose: () => void
}

export const PostActionDialog = ({
    visible,
    ticketNumber,
    onCharge,
    onClose
}: PostActionDialogProps) => (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
        <View className="flex-1 items-center justify-center px-8 bg-black/40">
            <View className="w-full max-w-sm bg-card rounded-3xl p-6 items-center">
                <View
                    className="w-14 h-14 rounded-full items-center justify-center mb-3"
                    style={{ backgroundColor: 'hsla(158, 64%, 38%, 0.12)' }}
                >
                    <CheckCircle2 size={30} color="hsl(158, 64%, 38%)" strokeWidth={2} />
                </View>
                <Text className="text-foreground text-lg font-bold">Pedido registrado</Text>
                <Text className="text-muted-foreground text-sm mt-1">Ticket {ticketNumber}</Text>

                <View className="w-full mt-5">
                    <PrimaryButton label="Cobrar pedido" onPress={onCharge} />
                </View>
                <Pressable onPress={onClose} className="mt-3 py-2 active:opacity-70">
                    <Text className="text-muted-foreground text-sm font-medium">Cerrar</Text>
                </Pressable>
            </View>
        </View>
    </Modal>
)
