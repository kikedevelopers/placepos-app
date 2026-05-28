import { Pressable, Text, View } from 'react-native'
import { Package } from 'lucide-react-native'
import { Product } from '@/api/requests/products'
import { formatCurrency, formatNumber } from '@/utils/numbers'

const LOW_STOCK_THRESHOLD = 10

export const ProductCard = ({
    product,
    onPress
}: {
    product: Product
    onPress: () => void
}) => {
    const isChild = product.parent_id !== null
    const lowStock = product.stock_display < LOW_STOCK_THRESHOLD
    const price = product.prices?.[0]?.sale_price
    const meta = [product.sku_code || 'Sin SKU', product.packaging?.name].filter(Boolean).join(' · ')

    return (
        <Pressable onPress={onPress} className="active:opacity-90 active:scale-[0.99]">
            <View
                className="bg-card rounded-2xl border border-border p-4"
                style={{
                    shadowColor: 'hsl(222, 47%, 11%)',
                    shadowOpacity: 0.04,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 },
                    elevation: 2
                }}
            >
                <View className="flex-row items-center gap-3 mb-2">
                    <View
                        className="w-10 h-10 rounded-xl items-center justify-center"
                        style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                    >
                        <Package size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                    </View>
                    <View className="flex-1">
                        <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                            {product.name}
                        </Text>
                        <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                            {meta}
                        </Text>
                    </View>
                    <View
                        className="rounded-full px-2 py-0.5"
                        style={{
                            backgroundColor: isChild
                                ? 'hsla(199, 89%, 45%, 0.12)'
                                : 'hsla(215, 16%, 47%, 0.12)'
                        }}
                    >
                        <Text
                            className={`text-[10px] font-semibold ${isChild ? 'text-info' : 'text-muted-foreground'}`}
                        >
                            {isChild ? 'Presentación' : 'Base'}
                        </Text>
                    </View>
                </View>

                <View className="flex-row items-end justify-between pt-2 border-t border-border/60">
                    <View>
                        <Text className="text-[11px] text-muted-foreground">Existencias</Text>
                        <Text
                            className={`text-sm font-semibold ${lowStock ? 'text-destructive' : 'text-foreground'}`}
                        >
                            {formatNumber(product.stock_display)}
                            {product.packaging ? ` ${product.packaging.name}` : ''}
                        </Text>
                    </View>
                    <View className="items-end">
                        <Text className="text-[11px] text-muted-foreground">Costo → Precio</Text>
                        <Text className="text-sm font-semibold text-foreground">
                            {formatCurrency(product.cost)} →{' '}
                            {price != null ? formatCurrency(price) : '—'}
                        </Text>
                    </View>
                </View>
            </View>
        </Pressable>
    )
}
