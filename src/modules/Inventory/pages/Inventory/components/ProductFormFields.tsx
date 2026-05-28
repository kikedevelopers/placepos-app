import { Pressable, Text, View } from 'react-native'
import { Controller, useWatch, type FieldArrayWithId, type UseFormReturn } from 'react-hook-form'
import { Plus } from 'lucide-react-native'
import { FormField, MoneyInput } from '@/components'
import { ProductFormData } from '../schemas/product.schema'
import { CategoryField } from './CategoryField'
import { PackagingField } from './PackagingField'
import { PriceRow } from './PriceRow'
import { SwitchRow } from './SwitchRow'

type ProductFormFieldsProps = {
    form: UseFormReturn<ProductFormData>
    fields: FieldArrayWithId<ProductFormData, 'prices', 'id'>[]
    addPrice: () => void
    removePrice: (index: number) => void
    canAddPrice: boolean
    canRemovePrice: boolean
}

export const ProductFormFields = ({
    form,
    fields,
    addPrice,
    removePrice,
    canAddPrice,
    canRemovePrice
}: ProductFormFieldsProps) => {
    const { control, watch, setValue, formState } = form
    const errors = formState.errors
    const cost = useWatch({ control, name: 'cost' }) ?? 0
    const pricesError = errors.prices?.root?.message ?? errors.prices?.message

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
                        name="stock"
                        label="Stock disponible"
                        placeholder="0"
                        error={errors.stock?.message}
                        keyboardType="decimal-pad"
                    />
                </View>
                <View className="flex-1">
                    <Controller
                        control={control}
                        name="cost"
                        render={({ field }) => (
                            <MoneyInput
                                label="Costo unitario"
                                value={field.value}
                                onChangeValue={(v) => {
                                    field.onChange(v ?? 0)
                                    // Revalida los precios (precio ≥ costo) al cambiar el costo.
                                    form.trigger('prices')
                                }}
                                onBlur={field.onBlur}
                                prefix="$ "
                                error={errors.cost?.message}
                            />
                        )}
                    />
                </View>
            </View>

            <View className="gap-3">
                <View className="flex-row items-center justify-between">
                    <Text className="text-foreground/70 text-[13px] font-semibold ml-0.5">
                        Precios de venta
                    </Text>
                    {canAddPrice ? (
                        <Pressable
                            onPress={addPrice}
                            className="flex-row items-center gap-1 rounded-full px-3 py-1.5 active:opacity-80"
                            style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                        >
                            <Plus size={14} color="hsl(217, 91%, 50%)" strokeWidth={2.5} />
                            <Text className="text-primary text-xs font-semibold">Agregar</Text>
                        </Pressable>
                    ) : null}
                </View>
                {pricesError ? (
                    <Text className="text-destructive text-xs ml-0.5">{pricesError}</Text>
                ) : null}
                {fields.map((field, index) => (
                    <PriceRow
                        key={field.id}
                        control={control}
                        index={index}
                        cost={cost}
                        canRemove={canRemovePrice}
                        onRemove={() => removePrice(index)}
                        error={errors.prices?.[index]?.sale_price?.message}
                    />
                ))}
            </View>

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
