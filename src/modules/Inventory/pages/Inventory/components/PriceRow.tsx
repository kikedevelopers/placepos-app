import { Pressable, Text, View } from 'react-native'
import { Control, Controller, useWatch } from 'react-hook-form'
import { Trash2 } from 'lucide-react-native'
import { MoneyInput } from '@/components'
import { formatCurrency, formatNumber } from '@/utils/numbers'
import { ProductFormData } from '../schemas/product.schema'

const round2 = (n: number): number => Math.round(n * 100) / 100

type PriceRowProps = {
    control: Control<ProductFormData>
    index: number
    cost: number
    canRemove: boolean
    onRemove: () => void
    error?: string
}

export const PriceRow = ({ control, index, cost, canRemove, onRemove, error }: PriceRowProps) => {
    const salePrice = useWatch({ control, name: `prices.${index}.sale_price` }) ?? 0
    const profit = round2(salePrice - cost)
    const margin = salePrice > 0 ? round2((profit / salePrice) * 100) : 0
    const isPrimary = index === 0

    return (
        <View
            className="rounded-xl border p-3"
            style={{
                borderColor: isPrimary ? 'hsla(217, 91%, 50%, 0.4)' : 'hsl(214, 32%, 89%)',
                backgroundColor: isPrimary ? 'hsla(217, 91%, 50%, 0.05)' : 'hsl(0, 0%, 100%)'
            }}
        >
            <View className="flex-row items-center justify-between mb-2">
                <Text className="text-foreground text-xs font-semibold">
                    {isPrimary ? 'Precio principal' : `Precio ${index + 1}`}
                </Text>
                {canRemove ? (
                    <Pressable onPress={onRemove} hitSlop={8} className="active:opacity-60">
                        <Trash2 size={16} color="hsl(0, 84%, 55%)" />
                    </Pressable>
                ) : null}
            </View>

            <Controller
                control={control}
                name={`prices.${index}.sale_price`}
                render={({ field }) => (
                    <MoneyInput
                        value={field.value}
                        onChangeValue={(v) => field.onChange(v ?? 0)}
                        onBlur={field.onBlur}
                        prefix="$ "
                        error={error}
                    />
                )}
            />

            <View className="flex-row gap-5 mt-2 px-0.5">
                <Text className="text-[11px] text-muted-foreground">
                    Ganancia{' '}
                    <Text className={`font-semibold ${profit < 0 ? 'text-destructive' : 'text-success'}`}>
                        {formatCurrency(profit)}
                    </Text>
                </Text>
                <Text className="text-[11px] text-muted-foreground">
                    Margen{' '}
                    <Text className={`font-semibold ${margin < 0 ? 'text-destructive' : 'text-foreground'}`}>
                        {formatNumber(margin)}%
                    </Text>
                </Text>
            </View>
        </View>
    )
}
