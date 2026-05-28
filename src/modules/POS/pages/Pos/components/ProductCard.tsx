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
    const lowStock = product.stock <= 0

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
                <View
                    className="w-9 h-9 rounded-xl items-center justify-center mb-2"
                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                >
                    <Package size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                </View>
                <Text className="text-foreground text-sm font-semibold" numberOfLines={2}>
                    {product.name}
                </Text>
                <Text className="text-primary text-sm font-bold mt-1">
                    {price != null ? formatCurrency(price) : '—'}
                </Text>
                <Text
                    className={`text-[11px] mt-0.5 ${lowStock ? 'text-destructive' : 'text-muted-foreground'}`}
                >
                    Stock: {formatNumber(product.stock)}
                </Text>
            </View>
        </Pressable>
    )
}
