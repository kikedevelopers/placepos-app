import { useMemo, useState } from 'react'
import { FlatList, Keyboard, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { useRouter } from 'expo-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ReceiptText, ScanLine, ShoppingCart, Wallet, X } from 'lucide-react-native'
import { createSale, CreateSalePayload, PosProduct } from '@/api/requests/pos'
import { ScreenState, SearchField } from '@/components'
import { useResponsive } from '@/hooks/useResponsive'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import { getErrorMessage } from '@/utils/errors'
import { formatCurrency, roundTo } from '@/utils/numbers'
import { CartItem, NewCartItem, usePosCart } from '@/modules/POS/store/usePosCart'
import { usePosItems } from './hooks/usePosData'
import { ProductCard } from './components/ProductCard'
import { ConfiguratorInitial, ProductConfigurator } from './components/ProductConfigurator'
import { CartSheet } from './components/CartSheet'
import { BarcodeScannerModal } from './components/BarcodeScannerModal'
import { DailyTicketsModal } from './components/DailyTicketsModal'
import { CashModal } from './components/CashModal'
import { PostActionDialog } from './components/PostActionDialog'
import { PaymentModal } from './components/PaymentModal'
import { ChargeOrder } from './hooks/usePayment'

type ConfigState = { product: PosProduct; initial: ConfiguratorInitial | null; editId: string | null }

const buildSalePayload = (cart: CartItem[], customer: { id: number; name: string } | null): CreateSalePayload => {
    const total = roundTo(cart.reduce((a, c) => a + c.total, 0), 2)
    const cost = roundTo(cart.reduce((a, c) => a + c.cost * c.quantity, 0), 2)
    const profit = roundTo(total - cost, 2)
    return {
        items: cart.map((c) => ({
            item_id: c.item_id,
            name: c.name,
            cost: c.cost,
            price: c.price,
            quantity: c.quantity,
            total: c.total,
            profit: c.profit,
            margin: c.margin,
            price_mode: c.price_mode,
            price_position: c.price_position,
            note: c.note
        })),
        total,
        cost,
        profit,
        margin: total > 0 ? roundTo((profit / total) * 100, 4) : 0,
        customer_id: customer?.id ?? null,
        customer_name: customer?.name ?? null
    }
}

const Pos = () => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const { isTablet } = useResponsive()
    const cols = isTablet ? 4 : 2

    const { data, isLoading, isError, error } = usePosItems()
    const [search, setSearch] = useState('')
    const debounced = useDebouncedValue(search, 200)

    const cartCount = usePosCart((s) => s.cart.length)
    const total = usePosCart((s) => s.total)
    const addToCart = usePosCart((s) => s.addToCart)
    const updateCartItem = usePosCart((s) => s.updateCartItem)

    const [config, setConfig] = useState<ConfigState | null>(null)
    const [cartOpen, setCartOpen] = useState(false)
    const [scanOpen, setScanOpen] = useState(false)
    const [ticketsOpen, setTicketsOpen] = useState(false)
    const [cashOpen, setCashOpen] = useState(false)
    const [postOrder, setPostOrder] = useState<ChargeOrder | null>(null)
    const [payOrder, setPayOrder] = useState<ChargeOrder | null>(null)
    const [registerError, setRegisterError] = useState('')

    const register = useMutation({ mutationFn: createSale })

    const products = useMemo(() => {
        const list = data ?? []
        const q = debounced.trim().toLowerCase()
        if (!q) return list
        return list.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                p.sku_code.toLowerCase().includes(q) ||
                p.bar_code.toLowerCase().includes(q)
        )
    }, [data, debounced])

    const onConfirmConfig = (item: NewCartItem) => {
        if (config?.editId) {
            updateCartItem(config.editId, {
                quantity: item.quantity,
                price: item.price,
                price_mode: item.price_mode,
                price_position: item.price_position,
                note: item.note
            })
        } else {
            addToCart(item)
        }
        setConfig(null)
    }

    const onScanned = (code: string) => {
        const product = (data ?? []).find((p) => p.bar_code === code)
        if (product) setConfig({ product, initial: null, editId: null })
        else setSearch(code)
    }

    const onEditItem = (item: CartItem) => {
        const product = (data ?? []).find((p) => p.id === item.item_id)
        if (!product) return
        setCartOpen(false)
        setConfig({
            product,
            editId: item.id,
            initial: {
                price: item.price,
                quantity: item.quantity,
                price_mode: item.price_mode,
                price_position: item.price_position,
                note: item.note
            }
        })
    }

    const handleRegister = () => {
        setRegisterError('')
        const { cart, customer } = usePosCart.getState()
        if (cart.length === 0) return
        const captured = roundTo(cart.reduce((a, c) => a + c.total, 0), 2)
        register.mutate(buildSalePayload(cart, customer), {
            onSuccess: (result) => {
                const charge: ChargeOrder = {
                    invoice_id: result.invoice_id,
                    ticket_number: result.ticket_number,
                    total: captured,
                    customer_name: customer?.name ?? null
                }
                setCartOpen(false)
                usePosCart.getState().clearCart()
                setPostOrder(charge)
            },
            onError: (e) => setRegisterError(getErrorMessage(e) ?? 'No se pudo registrar el pedido.')
        })
    }

    const onPaid = () => {
        queryClient.invalidateQueries({ queryKey: ['pos', 'items'] })
        queryClient.invalidateQueries({ queryKey: ['sales', 'today'] })
        queryClient.invalidateQueries({ queryKey: ['pos', 'cash-summary'] })
        setPayOrder(null)
    }

    return (
        <View className="flex-1 bg-background">
            <StatusBar style="dark" />
            <SafeAreaView edges={['top']} className="bg-card border-b border-border/70">
                <View className="flex-row items-center justify-between px-3 py-2">
                    <Pressable
                        onPress={() => router.replace('/(app)')}
                        hitSlop={8}
                        className="w-10 h-10 items-center justify-center active:opacity-60"
                    >
                        <X size={22} color="hsl(215, 16%, 40%)" />
                    </Pressable>
                    <Text className="text-foreground text-base font-bold">Punto de venta</Text>
                    <View className="flex-row items-center">
                        <Pressable
                            onPress={() => setCashOpen(true)}
                            hitSlop={8}
                            className="w-10 h-10 items-center justify-center active:opacity-60"
                        >
                            <Wallet size={20} color="hsl(215, 16%, 40%)" strokeWidth={2} />
                        </Pressable>
                        <Pressable
                            onPress={() => setTicketsOpen(true)}
                            hitSlop={8}
                            className="w-10 h-10 items-center justify-center active:opacity-60"
                        >
                            <ReceiptText size={20} color="hsl(215, 16%, 40%)" strokeWidth={2} />
                        </Pressable>
                    </View>
                </View>
            </SafeAreaView>

            <View className="flex-row items-center gap-2 px-5 pt-3 pb-1">
                <View className="flex-1">
                    <SearchField
                        value={search}
                        onChangeText={setSearch}
                        placeholder="Buscar por nombre, SKU o código"
                    />
                </View>
                <Pressable
                    onPress={() => {
                        Keyboard.dismiss()
                        setScanOpen(true)
                    }}
                    className="w-11 h-11 rounded-full bg-primary items-center justify-center active:opacity-80"
                >
                    <ScanLine size={20} color="white" strokeWidth={2.2} />
                </Pressable>
            </View>

            {isLoading ? <ScreenState kind="loading" /> : null}
            {isError ? <ScreenState kind="error" message={getErrorMessage(error)} /> : null}
            {data && products.length === 0 ? (
                <ScreenState kind="empty" message="No hay productos para mostrar." />
            ) : null}

            {data && products.length > 0 ? (
                <FlatList
                    key={cols}
                    data={products}
                    numColumns={cols}
                    columnWrapperStyle={{ gap: 12 }}
                    keyExtractor={(p) => String(p.id)}
                    renderItem={({ item }) => (
                        <ProductCard
                            product={item}
                            onPress={() => {
                                Keyboard.dismiss()
                                setConfig({ product: item, initial: null, editId: null })
                            }}
                        />
                    )}
                    contentContainerClassName="px-5 pt-2 pb-28 gap-3"
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode="on-drag"
                />
            ) : null}

            <SafeAreaView edges={['bottom']} className="absolute left-0 right-0 bottom-0">
                <View className="px-5 pb-3">
                    <Pressable
                        onPress={() => setCartOpen(true)}
                        className="flex-row items-center justify-between rounded-2xl px-5 h-14 active:opacity-90"
                        style={{
                            backgroundColor: 'hsl(217, 91%, 50%)',
                            shadowColor: 'hsl(217, 91%, 50%)',
                            shadowOpacity: 0.35,
                            shadowRadius: 14,
                            shadowOffset: { width: 0, height: 8 },
                            elevation: 6
                        }}
                    >
                        <View className="flex-row items-center gap-2">
                            <ShoppingCart size={20} color="white" strokeWidth={2.2} />
                            <Text className="text-white font-semibold">Ver carrito ({cartCount})</Text>
                        </View>
                        <Text className="text-white font-bold text-base">{formatCurrency(total)}</Text>
                    </Pressable>
                </View>
            </SafeAreaView>

            <ProductConfigurator
                visible={!!config}
                product={config?.product ?? null}
                initial={config?.initial ?? null}
                onClose={() => setConfig(null)}
                onConfirm={onConfirmConfig}
            />
            <CartSheet
                visible={cartOpen}
                onClose={() => setCartOpen(false)}
                onEditItem={onEditItem}
                onRegister={handleRegister}
                registering={register.isPending}
                registerError={registerError}
            />
            <PostActionDialog
                visible={!!postOrder}
                ticketNumber={postOrder?.ticket_number ?? ''}
                onCharge={() => {
                    setPayOrder(postOrder)
                    setPostOrder(null)
                }}
                onClose={() => setPostOrder(null)}
            />
            <PaymentModal
                visible={!!payOrder}
                order={payOrder}
                onClose={() => setPayOrder(null)}
                onPaid={onPaid}
            />
            <BarcodeScannerModal
                visible={scanOpen}
                onClose={() => setScanOpen(false)}
                onScanned={onScanned}
            />
            <DailyTicketsModal visible={ticketsOpen} onClose={() => setTicketsOpen(false)} />
            <CashModal visible={cashOpen} onClose={() => setCashOpen(false)} />
        </View>
    )
}

export default Pos
