import { create } from 'zustand'
import { PosCustomer } from '@/api/requests/pos'
import { roundTo } from '@/utils/numbers'

export type CartItem = {
    id: string
    item_id: number
    name: string
    cost: number
    quantity: number
    price: number
    price_mode: 'fixed' | 'manual'
    price_position: number | null
    total: number
    profit: number
    margin: number
    note: string | null
}

export type NewCartItem = Omit<CartItem, 'id' | 'total' | 'profit' | 'margin'>

const lineCalc = (price: number, cost: number, quantity: number) => ({
    total: roundTo(price * quantity, 2),
    profit: roundTo((price - cost) * quantity, 2),
    margin: price > 0 ? roundTo(((price - cost) / price) * 100, 4) : 0
})

const sumTotal = (cart: CartItem[]): number => roundTo(cart.reduce((acc, i) => acc + i.total, 0), 2)

const localId = (): string => `cart-${Date.now()}-${Math.round(Math.random() * 1e6)}`

type PosCartState = {
    cart: CartItem[]
    customer: PosCustomer | null
    total: number
    addToCart: (item: NewCartItem) => void
    updateQuantity: (id: string, quantity: number) => void
    updateCartItem: (id: string, partial: Partial<NewCartItem>) => void
    updateItemNote: (id: string, note: string) => void
    removeFromCart: (id: string) => void
    clearCart: () => void
    setCustomer: (customer: PosCustomer) => void
    clearCustomer: () => void
}

export const usePosCart = create<PosCartState>((set) => ({
    cart: [],
    customer: null,
    total: 0,

    addToCart: (item) =>
        set((state) => {
            // Fusiona solo si coinciden producto, precio Y nota (líneas con notas
            // distintas — p. ej. "con hielo"/"sin hielo" — quedan separadas).
            const existing = state.cart.find(
                (c) =>
                    c.item_id === item.item_id &&
                    c.price === item.price &&
                    (c.note ?? '') === (item.note ?? '')
            )
            let cart: CartItem[]
            if (existing) {
                cart = state.cart.map((c) => {
                    if (c.id !== existing.id) return c
                    const quantity = roundTo(c.quantity + item.quantity, 4)
                    return { ...c, quantity, ...lineCalc(c.price, c.cost, quantity) }
                })
            } else {
                cart = [
                    ...state.cart,
                    { ...item, id: localId(), ...lineCalc(item.price, item.cost, item.quantity) }
                ]
            }
            return { cart, total: sumTotal(cart) }
        }),

    updateQuantity: (id, quantity) =>
        set((state) => {
            if (quantity <= 0) {
                const cart = state.cart.filter((c) => c.id !== id)
                return { cart, total: sumTotal(cart) }
            }
            const cart = state.cart.map((c) =>
                c.id === id ? { ...c, quantity, ...lineCalc(c.price, c.cost, quantity) } : c
            )
            return { cart, total: sumTotal(cart) }
        }),

    updateCartItem: (id, partial) =>
        set((state) => {
            const cart = state.cart.map((c) => {
                if (c.id !== id) return c
                const next = { ...c, ...partial }
                return { ...next, ...lineCalc(next.price, next.cost, next.quantity) }
            })
            return { cart, total: sumTotal(cart) }
        }),

    updateItemNote: (id, note) =>
        set((state) => ({
            cart: state.cart.map((c) => (c.id === id ? { ...c, note: note || null } : c))
        })),

    removeFromCart: (id) =>
        set((state) => {
            const cart = state.cart.filter((c) => c.id !== id)
            return { cart, total: sumTotal(cart) }
        }),

    clearCart: () => set({ cart: [], customer: null, total: 0 }),
    setCustomer: (customer) => set({ customer }),
    clearCustomer: () => set({ customer: null })
}))
