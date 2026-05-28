import { useEffect, useState } from 'react'
import { FlatList, Modal, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X } from 'lucide-react-native'
import { SaleListItem } from '@/api/requests/sales'
import { ScreenState } from '@/components'
import { getErrorMessage } from '@/utils/errors'
import { formatCurrency } from '@/utils/numbers'
import { formatDateTime } from '@/utils/dates'
import { useDailySales } from '../hooks/useSales'
import { SaleDetailView } from './SaleDetailView'

const TicketRow = ({ ticket, onPress }: { ticket: SaleListItem; onPress: () => void }) => {
    const isSale = ticket.ticketType === 'SALE'
    return (
        <Pressable onPress={onPress} className="active:opacity-80">
            <View className="flex-row items-center gap-3 py-3 border-b border-border/50">
                <View
                    className="rounded-full px-2 py-0.5"
                    style={{
                        backgroundColor: isSale ? 'hsla(158, 64%, 38%, 0.12)' : 'hsla(32, 95%, 44%, 0.14)'
                    }}
                >
                    <Text className={`text-[10px] font-semibold ${isSale ? 'text-success' : 'text-warning'}`}>
                        {isSale ? 'Venta' : 'Pedido'}
                    </Text>
                </View>
                <View className="flex-1">
                    <Text className="text-foreground text-sm font-semibold" numberOfLines={1}>
                        {ticket.saleNumber ?? ticket.ticketNumber} · {ticket.customerName}
                    </Text>
                    <Text className="text-muted-foreground text-[11px]">
                        {formatDateTime(ticket.createdAt)}
                    </Text>
                </View>
                <Text className="text-foreground text-sm font-bold">{formatCurrency(ticket.total)}</Text>
            </View>
        </Pressable>
    )
}

export const DailyTicketsModal = ({ visible, onClose }: { visible: boolean; onClose: () => void }) => {
    const insets = useSafeAreaInsets()
    const { data, isLoading, isError, error, refetch } = useDailySales()
    const [detailId, setDetailId] = useState<number | null>(null)

    // Reset del detalle al cerrar (cross-platform; onDismiss solo dispara en iOS).
    useEffect(() => {
        if (!visible) setDetailId(null)
    }, [visible])

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
                {detailId != null ? (
                    <SaleDetailView saleId={detailId} onBack={() => setDetailId(null)} />
                ) : (
                    <>
                        <View className="flex-row items-center justify-between px-3 py-2 border-b border-border/70 bg-card">
                            <Pressable onPress={onClose} hitSlop={8} className="w-10 h-10 items-center justify-center active:opacity-60">
                                <X size={22} color="hsl(215, 16%, 40%)" />
                            </Pressable>
                            <Text className="text-foreground text-base font-bold">Tickets del día</Text>
                            <View className="w-10" />
                        </View>

                        {isLoading ? <ScreenState kind="loading" /> : null}
                        {isError ? (
                            <View className="items-center">
                                <ScreenState kind="error" message={getErrorMessage(error)} />
                                <Pressable
                                    onPress={() => refetch()}
                                    className="rounded-full px-4 py-2 active:opacity-80"
                                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                                >
                                    <Text className="text-primary text-sm font-semibold">Reintentar</Text>
                                </Pressable>
                            </View>
                        ) : null}
                        {data && data.length === 0 ? (
                            <ScreenState kind="empty" message="No hay tickets hoy." />
                        ) : null}

                        {data && data.length > 0 ? (
                            <FlatList
                                data={data}
                                keyExtractor={(t) => String(t.id)}
                                contentContainerClassName="px-5 pb-8"
                                renderItem={({ item }) => (
                                    <TicketRow ticket={item} onPress={() => setDetailId(item.id)} />
                                )}
                                showsVerticalScrollIndicator={false}
                            />
                        ) : null}
                    </>
                )}
            </View>
        </Modal>
    )
}
