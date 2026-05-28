import { useState } from 'react'
import { Platform } from 'react-native'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as Haptics from 'expo-haptics'
import { Product, ProductPayload, ProductPrice, ProductPricePayload } from '@/api/requests/products'
import { getErrorMessage } from '@/utils/errors'
import { parseDecimal } from '@/utils/numbers'
import { ProductFormData, productSchema } from '../schemas/product.schema'
import { useProductMutations } from './useProductMutations'

const round2 = (n: number): number => Math.round(n * 100) / 100

const buildPrice = (
    base: ProductPrice | undefined,
    salePrice: number,
    profit: number,
    margin: number
): ProductPricePayload => ({
    ...(base?.id ? { id: base.id } : {}),
    ...(base?.name ? { name: base.name } : {}),
    sale_price: salePrice,
    profit,
    margin
})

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
    cost: String(product?.cost ?? 0),
    sale_price: String(product?.prices?.[0]?.sale_price ?? product?.cost ?? 0)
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

    const submit = form.handleSubmit((data) => {
        setSubmitError('')
        const cost = parseDecimal(data.cost)
        const salePrice = parseDecimal(data.sale_price)
        const profit = round2(salePrice - cost)
        const margin = salePrice > 0 ? round2((profit / salePrice) * 100) : 0

        // Edita solo el primer precio y PRESERVA los demás (el PUT reemplaza el
        // set completo de prices; sin esto se borrarían precios creados en placepos).
        const existing = product?.prices ?? []
        const rest = existing.slice(1).map((p) => buildPrice(p, p.sale_price, p.profit, p.margin))
        const prices = [buildPrice(existing[0], salePrice, profit, margin), ...rest]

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
        submit,
        isEdit,
        isSubmitting: create.isPending || update.isPending,
        submitError
    }
}
