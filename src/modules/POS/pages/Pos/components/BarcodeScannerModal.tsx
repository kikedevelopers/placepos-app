import { useEffect, useState } from 'react'
import { Linking, Modal, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { ScanLine, X } from 'lucide-react-native'
import { PrimaryButton } from '@/components'

type BarcodeScannerModalProps = {
    visible: boolean
    onClose: () => void
    onScanned: (code: string) => void
}

export const BarcodeScannerModal = ({ visible, onClose, onScanned }: BarcodeScannerModalProps) => {
    const insets = useSafeAreaInsets()
    const [permission, requestPermission] = useCameraPermissions()
    const [scanned, setScanned] = useState(false)

    useEffect(() => {
        if (visible) setScanned(false)
    }, [visible])

    const handleScanned = (data: string) => {
        if (scanned) return
        setScanned(true)
        onScanned(data)
        onClose()
    }

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View className="flex-1" style={{ backgroundColor: 'hsl(0, 0%, 0%)' }}>
                <View
                    className="flex-row items-center justify-between px-3 pb-2"
                    style={{ paddingTop: insets.top + 6 }}
                >
                    <Pressable onPress={onClose} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                        <X size={24} color="hsl(0, 0%, 100%)" />
                    </Pressable>
                    <Text className="text-white text-base font-bold">Escanear código</Text>
                    <View className="w-10" />
                </View>

                {!permission ? (
                    <View className="flex-1 items-center justify-center" />
                ) : !permission.granted ? (
                    <View className="flex-1 items-center justify-center px-8">
                        <View
                            className="w-16 h-16 rounded-2xl items-center justify-center mb-4"
                            style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.18)' }}
                        >
                            <ScanLine size={30} color="hsl(213, 94%, 68%)" strokeWidth={1.8} />
                        </View>
                        <Text className="text-white text-base font-semibold text-center">
                            Permiso de cámara
                        </Text>
                        <Text className="text-white/70 text-sm text-center mt-1.5 mb-5">
                            {permission.canAskAgain
                                ? 'Necesitamos la cámara para escanear códigos de barras.'
                                : 'Habilita el permiso de cámara en los ajustes del sistema.'}
                        </Text>
                        <View className="w-full max-w-xs">
                            <PrimaryButton
                                label={permission.canAskAgain ? 'Permitir cámara' : 'Abrir ajustes'}
                                onPress={permission.canAskAgain ? requestPermission : Linking.openSettings}
                            />
                        </View>
                    </View>
                ) : (
                    <View className="flex-1">
                        <CameraView
                            style={{ flex: 1 }}
                            facing="back"
                            barcodeScannerSettings={{
                                barcodeTypes: ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39']
                            }}
                            onBarcodeScanned={({ data }) => handleScanned(data)}
                        />
                        <View className="absolute left-0 right-0 items-center" style={{ bottom: insets.bottom + 32 }}>
                            <View className="rounded-full px-4 py-2" style={{ backgroundColor: 'hsla(0, 0%, 0%, 0.55)' }}>
                                <Text className="text-white text-sm">Apunta al código de barras</Text>
                            </View>
                        </View>
                    </View>
                )}
            </View>
        </Modal>
    )
}
