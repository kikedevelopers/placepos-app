import { useState } from 'react'
import { Keyboard, Modal, Pressable, Text, TextInput, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Minus, Plus } from 'lucide-react-native'
import { PosProduct } from '@/api/requests/pos'
import { MoneyInput, PrimaryButton } from '@/components'
import { formatCurrency, parseDecimal, roundTo } from '@/utils/numbers'
import { NewCartItem } from '@/modules/POS/store/usePosCart'

export type ConfiguratorInitial = {
    price: number
    quantity: number
    price_mode: 'fixed' | 'manual'
    price_position: number | null
    note: string | null
}

type ProductConfiguratorProps = {
    visible: boolean
    product: PosProduct | null
    initial: ConfiguratorInitial | null
    onClose: () => void
    onConfirm: (item: NewCartItem) => void
}

const Body = ({
    product,
    initial,
    onClose,
    onConfirm
}: {
    product: PosProduct
    initial: ConfiguratorInitial | null
    onClose: () => void
    onConfirm: (item: NewCartItem) => void
}) => {
    const insets = useSafeAreaInsets()
    const hasPrices = product.prices.length > 0
    const [mode, setMode] = useState<'fixed' | 'manual'>(initial?.price_mode ?? (hasPrices ? 'fixed' : 'manual'))
    const [position, setPosition] = useState<number>(initial?.price_position ?? 0)
    const [manualPrice, setManualPrice] = useState<number | null>(
        initial?.price_mode === 'manual' ? initial.price : null
    )
    const [qty, setQty] = useState(String(initial?.quantity ?? 1))
    const [note, setNote] = useState(initial?.note ?? '')

    const quantity = parseDecimal(qty)
    const price = mode === 'fixed' && hasPrices ? product.prices[position]?.sale_price ?? 0 : manualPrice ?? 0
    const validQty = Number.isFinite(quantity) && quantity > 0
    const total = validQty ? roundTo(price * quantity, 2) : 0
    const canAdd = validQty && price > 0 && price >= product.cost

    const stepQty = (delta: number) => {
        const next = Math.max(0, roundTo((Number.isFinite(quantity) ? quantity : 0) + delta, 4))
        setQty(String(next))
    }

    const confirm = () => {
        if (!canAdd) return
        onConfirm({
            item_id: product.id,
            name: product.name,
            cost: product.cost,
            quantity,
            price,
            price_mode: mode,
            price_position: mode === 'fixed' && hasPrices ? position : null,
            note: note.trim() || null
        })
    }

    return (
        <Pressable
            onPress={() => Keyboard.dismiss()}
            className="bg-card rounded-t-3xl px-5 pt-3"
            style={{ paddingBottom: insets.bottom + 16 }}
        >
            <View className="self-center w-10 h-1 rounded-full bg-border mb-4" />
            <Text className="text-foreground text-base font-bold" numberOfLines={1}>
                {product.name}
            </Text>
            <Text className="text-muted-foreground text-xs mb-4">
                Costo {formatCurrency(product.cost)}
            </Text>

            <Text className="text-foreground/70 text-[13px] font-semibold mb-2">Precio</Text>
            <View className="flex-row flex-wrap gap-2 mb-3">
                {product.prices.map((p, i) => {
                    const active = mode === 'fixed' && position === i
                    return (
                        <Pressable
                            key={p.id}
                            onPress={() => {
                                setMode('fixed')
                                setPosition(i)
                            }}
                            className="active:opacity-80"
                        >
                            <View
                                className={`rounded-full px-3.5 py-2 border ${active ? 'border-transparent' : 'border-border'}`}
                                style={{ backgroundColor: active ? 'hsl(217, 91%, 50%)' : 'hsl(0, 0%, 100%)' }}
                            >
                                <Text className={`text-xs font-semibold ${active ? 'text-white' : 'text-foreground'}`}>
                                    {product.prices.length > 1 ? `P${i + 1}: ` : ''}
                                    {formatCurrency(p.sale_price)}
                                </Text>
                            </View>
                        </Pressable>
                    )
                })}
                <Pressable onPress={() => setMode('manual')} className="active:opacity-80">
                    <View
                        className={`rounded-full px-3.5 py-2 border border-dashed ${mode === 'manual' ? 'border-primary' : 'border-border'}`}
                    >
                        <Text className={`text-xs font-semibold ${mode === 'manual' ? 'text-primary' : 'text-muted-foreground'}`}>
                            Manual
                        </Text>
                    </View>
                </Pressable>
            </View>

            {mode === 'manual' ? (
                <View className="mb-3">
                    <MoneyInput value={manualPrice} onChangeValue={setManualPrice} prefix="$ " />
                </View>
            ) : null}

            <Text className="text-foreground/70 text-[13px] font-semibold mb-2">Cantidad</Text>
            <View className="flex-row items-center gap-3 mb-3">
                <Pressable
                    onPress={() => stepQty(-1)}
                    className="w-11 h-11 rounded-xl bg-secondary items-center justify-center active:opacity-70"
                >
                    <Minus size={18} color="hsl(215, 16%, 40%)" strokeWidth={2.5} />
                </Pressable>
                <View className="flex-1 h-11 px-3 justify-center rounded-xl border border-border bg-card">
                    <TextInput
                        value={qty}
                        onChangeText={setQty}
                        keyboardType="decimal-pad"
                        selectionColor="hsl(217, 91%, 50%)"
                        className="text-foreground text-base text-center"
                        style={{ paddingVertical: 0 }}
                    />
                </View>
                <Pressable
                    onPress={() => stepQty(1)}
                    className="w-11 h-11 rounded-xl bg-secondary items-center justify-center active:opacity-70"
                >
                    <Plus size={18} color="hsl(215, 16%, 40%)" strokeWidth={2.5} />
                </Pressable>
            </View>

            <View className="h-11 px-3.5 justify-center rounded-xl border border-border bg-card mb-3">
                <TextInput
                    value={note}
                    onChangeText={setNote}
                    placeholder="Nota (opcional)"
                    placeholderTextColor="hsl(215, 16%, 62%)"
                    selectionColor="hsl(217, 91%, 50%)"
                    className="text-foreground text-sm"
                    style={{ paddingVertical: 0 }}
                />
            </View>

            <View className="flex-row items-center justify-between mb-3">
                <Text className="text-muted-foreground text-sm">Total</Text>
                <Text className="text-foreground text-xl font-bold">{formatCurrency(total)}</Text>
            </View>
            {price > 0 && price < product.cost ? (
                <Text className="text-destructive text-xs mb-2">
                    El precio no puede ser menor al costo.
                </Text>
            ) : null}

            <View className="flex-row gap-3">
                <Pressable
                    onPress={onClose}
                    className="flex-1 h-[52px] rounded-2xl border border-border items-center justify-center active:opacity-70"
                >
                    <Text className="text-foreground font-semibold">Cancelar</Text>
                </Pressable>
                <View className="flex-1">
                    <PrimaryButton label="Agregar" onPress={confirm} disabled={!canAdd} />
                </View>
            </View>
        </Pressable>
    )
}

export const ProductConfigurator = ({
    visible,
    product,
    initial,
    onClose,
    onConfirm
}: ProductConfiguratorProps) => (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
        <View className="flex-1 justify-end">
            <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} />
            {visible && product ? (
                <Body
                    key={product.id}
                    product={product}
                    initial={initial}
                    onClose={onClose}
                    onConfirm={onConfirm}
                />
            ) : null}
        </View>
    </Modal>
)
