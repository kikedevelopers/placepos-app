import { Modal, Pressable, ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AlertCircle, ChevronRight, ShoppingCart, User, X } from 'lucide-react-native'
import { PrimaryButton } from '@/components'
import { formatCurrency } from '@/utils/numbers'
import { CartItem, usePosCart } from '@/modules/POS/store/usePosCart'
import { CartItemRow } from './CartItemRow'

type CartSheetProps = {
    visible: boolean
    onClose: () => void
    onEditItem: (item: CartItem) => void
    onOpenCustomer: () => void
    onRegister: () => void
    registering: boolean
    registerError: string
}

export const CartSheet = ({
    visible,
    onClose,
    onEditItem,
    onOpenCustomer,
    onRegister,
    registering,
    registerError
}: CartSheetProps) => {
    const insets = useSafeAreaInsets()
    const cart = usePosCart((s) => s.cart)
    const customer = usePosCart((s) => s.customer)
    const total = usePosCart((s) => s.total)
    const removeFromCart = usePosCart((s) => s.removeFromCart)

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View className="flex-1 bg-background">
                <View className="bg-card border-b border-border/70" style={{ paddingTop: insets.top }}>
                    <View className="flex-row items-center justify-between px-3 py-2">
                        <Pressable onPress={onClose} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                            <X size={22} color="hsl(215, 16%, 40%)" />
                        </Pressable>
                        <Text className="text-foreground text-base font-bold">Carrito</Text>
                        <View className="w-10" />
                    </View>
                </View>

                <Pressable
                    onPress={onOpenCustomer}
                    className="flex-row items-center gap-3 px-5 py-3 bg-card border-b border-border/60 active:opacity-80"
                >
                    <View
                        className="w-9 h-9 rounded-full items-center justify-center"
                        style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                    >
                        <User size={16} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                    </View>
                    <Text className="flex-1 text-sm font-medium text-foreground" numberOfLines={1}>
                        {customer ? customer.name : 'Agregar cliente'}
                    </Text>
                    <ChevronRight size={18} color="hsl(215, 16%, 60%)" />
                </Pressable>

                <ScrollView contentContainerClassName="px-5 pb-4" showsVerticalScrollIndicator={false}>
                    {cart.length === 0 ? (
                        <View className="items-center justify-center py-20">
                            <ShoppingCart size={28} color="hsl(215, 16%, 55%)" strokeWidth={1.8} />
                            <Text className="text-muted-foreground text-sm mt-3">El carrito está vacío.</Text>
                        </View>
                    ) : (
                        cart.map((item) => (
                            <CartItemRow
                                key={item.id}
                                item={item}
                                onEdit={() => onEditItem(item)}
                                onRemove={() => removeFromCart(item.id)}
                            />
                        ))
                    )}
                </ScrollView>

                <View className="bg-card border-t border-border/70 px-5 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
                    <View className="flex-row items-center justify-between mb-3">
                        <Text className="text-muted-foreground text-sm">Total</Text>
                        <Text className="text-foreground text-2xl font-bold">{formatCurrency(total)}</Text>
                    </View>
                    {registerError ? (
                        <View className="flex-row items-start gap-2 mb-3">
                            <AlertCircle size={14} color="hsl(0, 84%, 55%)" />
                            <Text className="text-destructive text-xs flex-1">{registerError}</Text>
                        </View>
                    ) : null}
                    <PrimaryButton
                        label="Registrar pedido"
                        loading={registering}
                        disabled={cart.length === 0}
                        onPress={onRegister}
                    />
                </View>
            </View>
        </Modal>
    )
}
