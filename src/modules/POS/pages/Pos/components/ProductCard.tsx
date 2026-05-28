import { Pressable, Text, View } from 'react-native'
import { Package } from 'lucide-react-native'
import { PosProduct } from '@/api/requests/pos'
import { formatCurrency, formatNumber } from '@/utils/numbers'

export const ProductCard = ({
    product,
    onPress
}: {
    product: PosProduct
    onPress: () => void
}) => {
    const price = product.prices[0]?.sale_price
    const outOfStock = product.stock <= 0

    return (
        <Pressable onPress={onPress} className="flex-1 active:scale-[0.97] active:opacity-90">
            <View
                className="bg-card rounded-2xl border border-border p-3.5"
                style={{
                    shadowColor: 'hsl(222, 47%, 11%)',
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 4 },
                    elevation: 2
                }}
            >
                <View className="flex-row items-center justify-between mb-2.5">
                    <View
                        className="w-9 h-9 rounded-xl items-center justify-center"
                        style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                    >
                        <Package size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                    </View>
                    <View
                        className="rounded-full px-2 py-0.5"
                        style={{
                            backgroundColor: outOfStock
                                ? 'hsla(0, 84%, 55%, 0.12)'
                                : 'hsla(215, 16%, 47%, 0.10)'
                        }}
                    >
                        <Text
                            className={`text-[10px] font-semibold ${outOfStock ? 'text-destructive' : 'text-muted-foreground'}`}
                        >
                            {outOfStock ? 'Sin stock' : formatNumber(product.stock)}
                        </Text>
                    </View>
                </View>

                <Text
                    className="text-foreground text-sm font-semibold"
                    numberOfLines={2}
                    style={{ minHeight: 36, lineHeight: 18 }}
                >
                    {product.name}
                </Text>

                <Text className="text-primary text-base font-bold mt-1.5">
                    {price != null ? formatCurrency(price) : '—'}
                </Text>
            </View>
        </Pressable>
    )
}
