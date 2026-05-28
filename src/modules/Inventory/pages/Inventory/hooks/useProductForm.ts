import { useState } from 'react'
import { Platform } from 'react-native'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as Haptics from 'expo-haptics'
import { Product, ProductPayload, ProductPricePayload } from '@/api/requests/products'
import { getErrorMessage } from '@/utils/errors'
import { parseDecimal } from '@/utils/numbers'
import { ProductFormData, productSchema } from '../schemas/product.schema'
import { useProductMutations } from './useProductMutations'

const MAX_PRICES = 4
const round2 = (n: number): number => Math.round(n * 100) / 100

const toDefaults = (product: Product | null): ProductFormData => ({
    name: product?.name ?? '',
    sku_code: product?.sku_code ?? '',
    bar_code: product?.bar_code ?? '',
    description: product?.description ?? '',
    category_id: product?.category_id ?? null,
    packaging_id: product?.packaging_id ?? null,
    show_in_pos: product?.show_in_pos ?? true,
    is_purchasable: product?.is_purchasable ?? false,
    stock: String(product?.stock ?? 0),
    cost: product?.cost ?? 0,
    prices: product?.prices?.length
        ? product.prices.map((p) => ({
              id: p.id,
              sale_price: p.sale_price,
              profit: p.profit,
              margin: p.margin
          }))
        : [{ sale_price: 0, profit: 0, margin: 0 }]
})

export const useProductForm = (product: Product | null, onSuccess: () => void) => {
    const { create, update } = useProductMutations()
    const [submitError, setSubmitError] = useState('')
    const isEdit = !!product

    const form = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
        mode: 'onChange',
        defaultValues: toDefaults(product)
    })

    const { fields, append, remove } = useFieldArray({ control: form.control, name: 'prices' })

    const addPrice = () => {
        if (fields.length < MAX_PRICES) append({ sale_price: 0, profit: 0, margin: 0 })
    }
    const removePrice = (index: number) => {
        if (fields.length > 1) remove(index)
    }

    const submit = form.handleSubmit((data) => {
        setSubmitError('')
        const cost = data.cost
        const prices: ProductPricePayload[] = data.prices.map((p) => {
            const profit = round2(p.sale_price - cost)
            const margin = p.sale_price > 0 ? round2((profit / p.sale_price) * 100) : 0
            return { ...(p.id ? { id: p.id } : {}), sale_price: p.sale_price, profit, margin }
        })

        const payload: ProductPayload = {
            name: data.name.trim(),
            sku_code: data.sku_code.trim() || undefined,
            bar_code: data.bar_code.trim() || undefined,
            description: data.description.trim() || undefined,
            product_type: product?.product_type ?? 'SIMPLE',
            category_id: data.category_id,
            packaging_id: data.packaging_id,
            show_in_pos: data.show_in_pos,
            is_purchasable: data.is_purchasable,
            stock: parseDecimal(data.stock),
            cost,
            prices
        }

        const handlers = {
            onSuccess: () => {
                if (Platform.OS !== 'web') {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
                }
                onSuccess()
            },
            onError: (error: unknown) =>
                setSubmitError(getErrorMessage(error) ?? 'No se pudo guardar el producto.')
        }

        if (isEdit && product) {
            update.mutate({ id: product.id, payload }, handlers)
        } else {
            create.mutate(payload, handlers)
        }
    })

    return {
        form,
        fields,
        addPrice,
        removePrice,
        canAddPrice: fields.length < MAX_PRICES,
        canRemovePrice: fields.length > 1,
        submit,
        isEdit,
        isSubmitting: create.isPending || update.isPending,
        submitError
    }
}
