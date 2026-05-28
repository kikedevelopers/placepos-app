import { Pressable, Text, View } from 'react-native'
import { Trash2 } from 'lucide-react-native'
import { formatCurrency, formatNumber } from '@/utils/numbers'
import { CartItem } from '@/modules/POS/store/usePosCart'

export const CartItemRow = ({
    item,
    onEdit,
    onRemove
}: {
    item: CartItem
    onEdit: () => void
    onRemove: () => void
}) => (
    <Pressable onPress={onEdit} className="active:opacity-80">
        <View className="flex-row items-center gap-3 py-3 border-b border-border/50">
            <View className="flex-1">
                <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                    {item.name}
                </Text>
                <Text className="text-muted-foreground text-[11px] mt-0.5" numberOfLines={1}>
                    {formatNumber(item.quantity)} × {formatCurrency(item.price)}
                    {item.note ? ` · ${item.note}` : ''}
                </Text>
            </View>
            <Text className="text-foreground text-sm font-bold">{formatCurrency(item.total)}</Text>
            <Pressable onPress={onRemove} hitSlop={8} className="active:opacity-60">
                <Trash2 size={16} color="hsl(0, 84%, 55%)" />
            </Pressable>
        </View>
    </Pressable>
)
