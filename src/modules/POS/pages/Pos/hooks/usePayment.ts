import { useRef, useState } from 'react'
import { Alert } from 'react-native'
import { useMutation } from '@tanstack/react-query'
import {
    PaymentMethod,
    PosBank,
    processPayment,
    ProcessPaymentPayload
} from '@/api/requests/pos'
import { useUserRole } from '@/hooks/useUserRole'
import { getErrorMessage } from '@/utils/errors'
import { roundTo } from '@/utils/numbers'
import { daysAheadISO } from '@/utils/dates'
import { uuidv4 } from '@/utils/id'

export type ChargeOrder = {
    invoice_id: number
    total: number
    ticket_number: string
    customer_name: string | null
}

export const usePayment = (order: ChargeOrder, banks: PosBank[], onPaid: () => void) => {
    const { canManage } = useUserRole()
    const mutation = useMutation({ mutationFn: processPayment })
    const opId = useRef(uuidv4()).current

    const [method, setMethod] = useState<PaymentMethod>('CASH')
    const [amountPaid, setAmountPaid] = useState<number | null>(order.total)
    const [bankId, setBankId] = useState('')
    const [duePreset, setDuePreset] = useState('1')
    const [submitError, setSubmitError] = useState('')

    const total = order.total
    const paid = amountPaid ?? 0
    const change = method === 'CASH' && paid > total ? roundTo(paid - total, 2) : 0
    const creditAmount = method === 'CREDIT' ? total : paid < total ? roundTo(total - paid, 2) : 0
    const isCredit = method === 'CREDIT' || creditAmount > 0
    const hasCustomer = !!order.customer_name
    const canConfirm =
        !mutation.isPending &&
        (method !== 'TRANSFER' || !!bankId) &&
        (!isCredit || hasCustomer) &&
        (method === 'CREDIT' || paid > 0)

    const run = (override: boolean) => {
        setSubmitError('')
        const bank = banks.find((b) => String(b.id) === bankId)
        const payload: ProcessPaymentPayload = {
            invoice_id: order.invoice_id,
            payment_method: method,
            amount_due: total,
            amount_paid: method === 'CREDIT' ? 0 : paid,
            change_amount: change,
            is_credit: isCredit,
            credit_amount: creditAmount,
            due_date: isCredit ? daysAheadISO(Number(duePreset)) : null,
            bank_id: method === 'TRANSFER' && bank ? bank.id : null,
            bank_name: method === 'TRANSFER' && bank ? bank.name : null,
            client_operation_id: opId,
            ...(override ? { override_margin: true, override_stock: true } : {})
        }
        mutation.mutate(payload, {
            onSuccess: () => onPaid(),
            onError: (e) => {
                const code = (e as { payload?: { code?: string } }).payload?.code
                if (code === 'DUPLICATE_OPERATION') return onPaid()
                if ((code === 'MARGIN_BELOW_MIN' || code === 'INSUFFICIENT_STOCK') && canManage && !override) {
                    Alert.alert(
                        'Autorización requerida',
                        getErrorMessage(e) ?? 'Esta venta requiere autorización.',
                        [
                            { text: 'Cancelar', style: 'cancel' },
                            { text: 'Autorizar', onPress: () => run(true) }
                        ]
                    )
                    return
                }
                setSubmitError(getErrorMessage(e) ?? 'No se pudo procesar el pago.')
            }
        })
    }

    return {
        method,
        setMethod,
        amountPaid,
        setAmountPaid,
        bankId,
        setBankId,
        duePreset,
        setDuePreset,
        total,
        change,
        creditAmount,
        isCredit,
        hasCustomer,
        canConfirm,
        isPending: mutation.isPending,
        submitError,
        submit: () => run(false)
    }
}
