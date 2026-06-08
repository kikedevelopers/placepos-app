import { ActivityIndicator, Modal, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { FileText, ImageIcon, LucideIcon, X } from 'lucide-react-native'
import { PressableScale } from '@/components/PressableScale'
import type { ShareFormat } from '../share/useShareTicket'

type OptionProps = {
    icon: LucideIcon
    title: string
    description: string
    color: string
    bg: string
    loading: boolean
    disabled: boolean
    onPress: () => void
}

const ShareOption = ({
    icon: Icon,
    title,
    description,
    color,
    bg,
    loading,
    disabled,
    onPress
}: OptionProps) => (
    <PressableScale onPress={onPress} disabled={disabled} containerStyle={{ opacity: disabled && !loading ? 0.6 : 1 }}>
        <View className="flex-row items-center gap-4 rounded-2xl border border-border bg-card p-4">
            <View className="h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: bg }}>
                {loading ? (
                    <ActivityIndicator color={color} />
                ) : (
                    <Icon size={22} color={color} strokeWidth={2.2} />
                )}
            </View>
            <View className="flex-1">
                <Text className="text-foreground text-sm font-semibold">{title}</Text>
                <Text className="text-muted-foreground text-xs mt-0.5">{description}</Text>
            </View>
        </View>
    </PressableScale>
)

type ShareSheetProps = {
    visible: boolean
    exporting: ShareFormat | null
    onClose: () => void
    onImage: () => void
    onPdf: () => void
}

export const ShareSheet = ({ visible, exporting, onClose, onImage, onPdf }: ShareSheetProps) => {
    const insets = useSafeAreaInsets()
    const busy = exporting !== null

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={() => !busy && onClose()}
        >
            <Pressable
                className="flex-1 justify-end"
                style={{ backgroundColor: 'rgba(15, 23, 42, 0.45)' }}
                onPress={() => !busy && onClose()}
            >
                {/* Stop propagation: tocar la hoja no cierra. */}
                <Pressable
                    onPress={() => {}}
                    className="rounded-t-3xl bg-background px-5 pt-4"
                    style={{ paddingBottom: Math.max(insets.bottom, 16) }}
                >
                    <View className="items-center mb-4">
                        <View className="h-1 w-10 rounded-full bg-border" />
                    </View>

                    <View className="flex-row items-center justify-between mb-1">
                        <Text className="text-foreground text-lg font-bold">Compartir ticket</Text>
                        <PressableScale
                            onPress={() => !busy && onClose()}
                            hitSlop={10}
                            accessibilityLabel="Cerrar"
                            className="h-8 w-8 items-center justify-center rounded-full bg-card border border-border"
                        >
                            <X size={16} color="hsl(215, 16%, 40%)" strokeWidth={2.2} />
                        </PressableScale>
                    </View>
                    <Text className="text-muted-foreground text-sm mb-4">
                        Elige cómo quieres compartir o guardar este ticket.
                    </Text>

                    <View className="gap-3">
                        <ShareOption
                            icon={ImageIcon}
                            title="Compartir como imagen"
                            description="Imagen PNG del recibo, lista para enviar."
                            color="hsl(217, 91%, 50%)"
                            bg="hsla(217, 91%, 50%, 0.12)"
                            loading={exporting === 'image'}
                            disabled={busy}
                            onPress={onImage}
                        />
                        <ShareOption
                            icon={FileText}
                            title="Compartir como PDF"
                            description="Documento PDF con el formato de factura."
                            color="hsl(0, 74%, 50%)"
                            bg="hsla(0, 84%, 55%, 0.12)"
                            loading={exporting === 'pdf'}
                            disabled={busy}
                            onPress={onPdf}
                        />
                    </View>
                </Pressable>
            </Pressable>
        </Modal>
    )
}
