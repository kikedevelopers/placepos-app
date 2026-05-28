import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AlertCircle, X } from 'lucide-react-native'
import { Customer } from '@/api/requests/customers'
import { PrimaryButton } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { PersonTypeToggle } from './PersonTypeToggle'
import { FormField } from './FormField'
import { useCustomerForm } from '../hooks/useCustomerForm'

type CustomerFormModalProps = {
    visible: boolean
    customer: Customer | null
    onClose: () => void
}

const FormBody = ({ customer, onClose }: { customer: Customer | null; onClose: () => void }) => {
    const insets = useSafeAreaInsets()
    const { contentMaxWidth } = useResponsive()
    const { form, submit, isEdit, isSubmitting, submitError } = useCustomerForm(customer, onClose)
    const { control, watch, setValue, formState } = form
    const errors = formState.errors
    const isCompany = watch('person_type') === 'COMPANY'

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
                        {isEdit ? 'Editar cliente' : 'Nuevo cliente'}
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
                        <PersonTypeToggle
                            value={watch('person_type')}
                            onChange={(t) => setValue('person_type', t, { shouldValidate: true })}
                        />
                        <FormField
                            control={control}
                            name="name"
                            label={isCompany ? 'Nombre de la empresa' : 'Nombre'}
                            placeholder={isCompany ? 'Razón social' : 'Nombre completo'}
                            error={errors.name?.message}
                            autoCapitalize="words"
                            maxLength={200}
                        />
                        <FormField
                            control={control}
                            name="doc_number"
                            label={isCompany ? 'NIT' : 'Documento de identidad'}
                            placeholder={isCompany ? 'NIT de la empresa' : 'Cédula / documento'}
                            error={errors.doc_number?.message}
                            autoCapitalize="none"
                            maxLength={30}
                        />
                        <FormField
                            control={control}
                            name="phone"
                            label="Teléfono"
                            placeholder="Número de contacto"
                            error={errors.phone?.message}
                            keyboardType="phone-pad"
                            maxLength={30}
                        />
                        <FormField
                            control={control}
                            name="email"
                            label="Correo electrónico"
                            placeholder="correo@ejemplo.com"
                            error={errors.email?.message}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            maxLength={255}
                        />
                        <FormField
                            control={control}
                            name="address"
                            label="Dirección"
                            placeholder="Dirección del cliente"
                            error={errors.address?.message}
                            maxLength={500}
                            multiline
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
                        label={isEdit ? 'Guardar cambios' : 'Crear cliente'}
                        loading={isSubmitting}
                        onPress={submit}
                    />
                </View>
            </View>
        </View>
    )
}

export const CustomerFormModal = ({ visible, customer, onClose }: CustomerFormModalProps) => (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
        {visible ? <FormBody key={customer?.id ?? 'new'} customer={customer} onClose={onClose} /> : null}
    </Modal>
)
