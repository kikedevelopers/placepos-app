import { View } from 'react-native'
import { UseFormReturn } from 'react-hook-form'
import { FormField } from '@/components'
import { ProductFormData } from '../schemas/product.schema'
import { CategoryField } from './CategoryField'
import { PackagingField } from './PackagingField'
import { SwitchRow } from './SwitchRow'

export const ProductFormFields = ({ form }: { form: UseFormReturn<ProductFormData> }) => {
    const { control, watch, setValue, formState } = form
    const errors = formState.errors

    return (
        <View className="gap-4">
            <FormField
                control={control}
                name="name"
                label="Nombre del producto"
                placeholder="Nombre del producto"
                error={errors.name?.message}
                maxLength={150}
            />

            <View className="flex-row gap-3">
                <View className="flex-1">
                    <FormField
                        control={control}
                        name="sku_code"
                        label="SKU"
                        placeholder="Código SKU"
                        error={errors.sku_code?.message}
                        autoCapitalize="characters"
                        maxLength={50}
                    />
                </View>
                <View className="flex-1">
                    <FormField
                        control={control}
                        name="bar_code"
                        label="Código de barras"
                        placeholder="Código"
                        error={errors.bar_code?.message}
                        autoCapitalize="characters"
                        maxLength={50}
                    />
                </View>
            </View>

            <FormField
                control={control}
                name="description"
                label="Descripción"
                placeholder="Descripción del producto"
                error={errors.description?.message}
                maxLength={500}
                multiline
            />

            <CategoryField
                value={watch('category_id')}
                onSelect={(id) => setValue('category_id', id, { shouldValidate: true })}
            />
            <PackagingField
                value={watch('packaging_id')}
                onSelect={(id) => setValue('packaging_id', id, { shouldValidate: true })}
            />

            <View className="flex-row gap-3">
                <View className="flex-1">
                    <FormField
                        control={control}
                        name="cost"
                        label="Costo unitario"
                        placeholder="0"
                        error={errors.cost?.message}
                        keyboardType="decimal-pad"
                    />
                </View>
                <View className="flex-1">
                    <FormField
                        control={control}
                        name="sale_price"
                        label="Precio de venta"
                        placeholder="0"
                        error={errors.sale_price?.message}
                        keyboardType="decimal-pad"
                    />
                </View>
            </View>

            <FormField
                control={control}
                name="stock"
                label="Stock disponible"
                placeholder="0"
                error={errors.stock?.message}
                keyboardType="decimal-pad"
            />

            <SwitchRow
                label="Disponible para venta"
                description="Visible en el punto de venta"
                value={watch('show_in_pos')}
                onValueChange={(v) => setValue('show_in_pos', v, { shouldValidate: true })}
            />
            <SwitchRow
                label="Disponible para compra"
                description="Se puede comprar a proveedores"
                value={watch('is_purchasable')}
                onValueChange={(v) => {
                    setValue('is_purchasable', v, { shouldValidate: true })
                    if (v) setValue('show_in_pos', false, { shouldValidate: true })
                }}
            />
        </View>
    )
}
