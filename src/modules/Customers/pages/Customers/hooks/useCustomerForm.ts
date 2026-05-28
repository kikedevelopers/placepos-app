import { useState } from 'react'
import { Platform } from 'react-native'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as Haptics from 'expo-haptics'
import { Customer, CustomerPayload } from '@/api/requests/customers'
import { getErrorMessage } from '@/utils/errors'
import { CustomerFormData, customerSchema } from '../schemas/customer.schema'
import { useCustomerMutations } from './useCustomerMutations'

const blankToUndefined = (value: string): string | undefined => value.trim() || undefined

const toDefaults = (customer: Customer | null): CustomerFormData => ({
    person_type: customer?.person_type ?? 'INDIVIDUAL',
    name: customer?.name ?? '',
    doc_number: customer?.doc_number ?? '',
    phone: customer?.phone ?? '',
    email: customer?.email ?? '',
    address: customer?.address ?? ''
})

export const useCustomerForm = (customer: Customer | null, onSuccess: () => void) => {
    const { create, update } = useCustomerMutations()
    const [submitError, setSubmitError] = useState('')
    const isEdit = !!customer

    const form = useForm<CustomerFormData>({
        resolver: zodResolver(customerSchema),
        mode: 'onChange',
        defaultValues: toDefaults(customer)
    })

    const submit = form.handleSubmit((data) => {
        setSubmitError('')
        const payload: CustomerPayload = {
            person_type: data.person_type,
            name: data.name.trim(),
            email: blankToUndefined(data.email),
            phone: blankToUndefined(data.phone),
            doc_number: blankToUndefined(data.doc_number),
            address: blankToUndefined(data.address)
        }
        const handlers = {
            onSuccess: () => {
                if (Platform.OS !== 'web') {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
                }
                onSuccess()
            },
            onError: (error: unknown) =>
                setSubmitError(getErrorMessage(error) ?? 'No se pudo guardar el cliente.')
        }
        if (isEdit && customer) {
            update.mutate({ id: customer.id, payload }, handlers)
        } else {
            create.mutate(payload, handlers)
        }
    })

    return {
        form,
        submit,
        isEdit,
        isSubmitting: create.isPending || update.isPending,
        submitError
    }
}
