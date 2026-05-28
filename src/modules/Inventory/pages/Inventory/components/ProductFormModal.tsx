import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AlertCircle, X } from 'lucide-react-native'
import { Product } from '@/api/requests/products'
import { PrimaryButton } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { ProductFormFields } from './ProductFormFields'
import { useProductForm } from '../hooks/useProductForm'

type ProductFormModalProps = {
    visible: boolean
    product: Product | null
    onClose: () => void
}

const FormBody = ({ product, onClose }: { product: Product | null; onClose: () => void }) => {
    const insets = useSafeAreaInsets()
    const { contentMaxWidth } = useResponsive()
    const {
        form,
        fields,
        addPrice,
        removePrice,
        canAddPrice,
        canRemovePrice,
        submit,
        isEdit,
        isSubmitting,
        submitError
    } = useProductForm(product, onClose)

    const centered = contentMaxWidth
        ? { maxWidth: contentMaxWidth, width: '100%' as const, alignSelf: 'center' as const }
        : undefined

    return (
        <View className="flex-1 bg-background">
            <View className="bg-card border-b border-border/70" style={{ paddingTop: insets.top }}>
                <View className="flex-row items-center justify-between px-3 py-2">
                    <Pressable
                        onPress={onClose}
                        hitSlop={8}
                        className="w-10 h-10 items-center justify-center rounded-xl active:opacity-60"
                    >
                        <X size={22} color="hsl(215, 16%, 40%)" />
                    </Pressable>
                    <Text className="text-foreground text-base font-bold">
                        {isEdit ? 'Editar producto' : 'Nuevo producto'}
                    </Text>
                    <View className="w-10" />
                </View>
            </View>

            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerClassName="p-5"
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View className="gap-4" style={centered}>
                        <ProductFormFields
                            form={form}
                            fields={fields}
                            addPrice={addPrice}
                            removePrice={removePrice}
                            canAddPrice={canAddPrice}
                            canRemovePrice={canRemovePrice}
                        />

                        {submitError ? (
                            <View
                                className="flex-row items-start gap-2 rounded-xl px-3 py-2.5"
                                style={{
                                    backgroundColor: 'hsla(0, 84%, 55%, 0.10)',
                                    borderWidth: 1,
                                    borderColor: 'hsla(0, 84%, 55%, 0.30)'
                                }}
                            >
                                <AlertCircle size={15} color="hsl(0, 84%, 55%)" />
                                <Text className="text-destructive text-xs flex-1 leading-4">
                                    {submitError}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <View
                className="bg-card border-t border-border/70 px-5 pt-3"
                style={{ paddingBottom: insets.bottom + 12 }}
            >
                <View style={centered}>
                    <PrimaryButton
                        label={isEdit ? 'Guardar cambios' : 'Crear producto'}
                        loading={isSubmitting}
                        onPress={submit}
                    />
                </View>
            </View>
        </View>
    )
}

export const ProductFormModal = ({ visible, product, onClose }: ProductFormModalProps) => (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
        {visible ? <FormBody key={product?.id ?? 'new'} product={product} onClose={onClose} /> : null}
    </Modal>
)
