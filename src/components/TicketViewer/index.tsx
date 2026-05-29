import { Modal, Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TicketViewerContent } from './TicketViewerContent'
import { useTicketViewer } from './store'

/**
 * Host global del TicketViewer. Se monta UNA vez en `(app)/_layout` y abre el
 * detalle de cualquier ticket desde el store global `useTicketViewer`.
 *
 * En iOS se presenta como `pageSheet` (tarjeta deslizable nativa con gesto de
 * cierre). En Android es un modal de pantalla completa con slide; ahí se aplica
 * el inset superior para no quedar bajo la status bar.
 */
export const TicketViewerHost = () => {
    const insets = useSafeAreaInsets()
    const { ticketId, visible, close } = useTicketViewer()

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={false}
            presentationStyle={Platform.OS === 'ios' ? 'pageSheet' : 'fullScreen'}
            onRequestClose={close}
        >
            <View
                className="flex-1 bg-background"
                style={Platform.OS === 'android' ? { paddingTop: insets.top } : undefined}
            >
                <TicketViewerContent ticketId={ticketId} onClose={close} />
            </View>
        </Modal>
    )
}

export { useTicketViewer } from './store'
