import { Fragment } from 'react'
import { Text, View } from 'react-native'
import { Mail, MapPin, Phone, Receipt, StickyNote, User } from 'lucide-react-native'
import type { CompanyProfile } from '@/api/requests/authentication/types'
import type { SaleDetail } from '@/api/requests/sales'
import { formatCurrency, formatNumber } from '@/utils/numbers'

// Recibo térmico fiel al `TicketReceipt` de placepos, adaptado a tamaños
// mobile. Es "papel": colores fijos blanco/negro independientes del tema.
const INK = '#111827' // negro suave
const SUB = '#6b7280' // gris 500 (texto secundario / notas)
const RULE = '#111827' // líneas fuertes
const HAIRLINE = '#d1d5db' // gris 300 (separador entre ítems)

const formatDate = (iso: string): string =>
    new Intl.DateTimeFormat('es-CO', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(new Date(iso))

/** Línea punteada robusta cross-platform (borderStyle dashed es inconsistente). */
const DashedRule = () => (
    <View style={{ height: 1, flexDirection: 'row', overflow: 'hidden' }}>
        {Array.from({ length: 48 }).map((_, i) => (
            <View key={i} style={{ width: 5, height: 1, marginRight: 4, backgroundColor: RULE }} />
        ))}
    </View>
)

const MetaRow = ({ icon: Icon, children }: { icon: typeof User; children: React.ReactNode }) => (
    <View className="flex-row items-center gap-1.5">
        <Icon size={11} color={INK} strokeWidth={2} />
        <Text style={{ color: INK, fontSize: 11 }}>{children}</Text>
    </View>
)

export const TicketReceipt = ({
    sale,
    company
}: {
    sale: SaleDetail
    company: CompanyProfile | null
}) => {
    const isOrder = sale.ticketType === 'ORDER'
    const typeLabel = isOrder ? 'PEDIDO' : 'TICKET DE VENTA'
    const displayNumber =
        sale.ticketType === 'SALE' && sale.saleNumber ? sale.saleNumber : sale.ticketNumber

    return (
        <View style={{ backgroundColor: '#ffffff', padding: 20 }}>
            {/* Encabezado — empresa */}
            <View style={{ borderBottomWidth: 2, borderColor: RULE, paddingBottom: 14, marginBottom: 14 }}>
                <Text
                    style={{
                        color: INK,
                        fontSize: 17,
                        fontWeight: '800',
                        textAlign: 'center',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5
                    }}
                >
                    {company?.name || 'Sin nombre de empresa'}
                </Text>
                <View className="items-center mt-2 gap-1">
                    {company?.address ? (
                        <MetaRow icon={MapPin}>{company.address}</MetaRow>
                    ) : null}
                    {company?.phone_number ? (
                        <MetaRow icon={Phone}>{company.phone_number}</MetaRow>
                    ) : null}
                    {company?.email ? <MetaRow icon={Mail}>{company.email}</MetaRow> : null}
                    {company?.document_number ? (
                        <Text style={{ color: INK, fontSize: 11 }}>NIT: {company.document_number}</Text>
                    ) : null}
                </View>
            </View>

            {/* Datos del ticket */}
            <View className="flex-row items-center justify-between mb-2">
                <Text style={{ color: INK, fontSize: 14, fontWeight: '800' }}>{typeLabel}</Text>
                <Text style={{ color: INK, fontSize: 14, fontWeight: '800' }}>{displayNumber}</Text>
            </View>
            <View className="gap-1 mb-3">
                <MetaRow icon={Receipt}>Fecha: {formatDate(sale.createdAt)}</MetaRow>
                <MetaRow icon={User}>Cliente: {sale.customerName}</MetaRow>
                {sale.createdBy ? <MetaRow icon={User}>Vendedor: {sale.createdBy}</MetaRow> : null}
            </View>
            <DashedRule />

            {/* Tabla de ítems */}
            <View className="mt-3">
                <View
                    className="flex-row items-end pb-1.5 mb-1"
                    style={{ borderBottomWidth: 2, borderColor: RULE }}
                >
                    <Text style={{ color: INK, fontSize: 10, fontWeight: '800', flex: 1 }}>
                        PRODUCTO
                    </Text>
                    <Text style={{ color: INK, fontSize: 10, fontWeight: '800', width: 30, textAlign: 'center' }}>
                        CANT
                    </Text>
                    <Text style={{ color: INK, fontSize: 10, fontWeight: '800', width: 64, textAlign: 'right' }}>
                        V.UNIT
                    </Text>
                    <Text style={{ color: INK, fontSize: 10, fontWeight: '800', width: 70, textAlign: 'right' }}>
                        V.TOTAL
                    </Text>
                </View>

                {sale.lines.map((line) => (
                    <Fragment key={line.id}>
                        <View
                            className="flex-row items-start py-1.5"
                            style={line.note ? undefined : { borderBottomWidth: 1, borderColor: HAIRLINE }}
                        >
                            <Text style={{ color: INK, fontSize: 12, flex: 1, paddingRight: 6 }}>
                                {line.name}
                            </Text>
                            <Text style={{ color: INK, fontSize: 11, width: 30, textAlign: 'center', fontVariant: ['tabular-nums'] }}>
                                {formatNumber(line.quantity)}
                            </Text>
                            <Text style={{ color: INK, fontSize: 11, width: 64, textAlign: 'right', fontVariant: ['tabular-nums'] }}>
                                {formatCurrency(line.price)}
                            </Text>
                            <Text style={{ color: INK, fontSize: 11, width: 70, textAlign: 'right', fontWeight: '600', fontVariant: ['tabular-nums'] }}>
                                {formatCurrency(line.total)}
                            </Text>
                        </View>
                        {line.note ? (
                            <View
                                className="flex-row items-start gap-1 pb-1.5"
                                style={{ borderBottomWidth: 1, borderColor: HAIRLINE }}
                            >
                                <StickyNote size={11} color={SUB} style={{ marginTop: 2 }} />
                                <Text style={{ color: SUB, fontSize: 11, fontStyle: 'italic', flex: 1 }}>
                                    {line.note}
                                </Text>
                            </View>
                        ) : null}
                    </Fragment>
                ))}
            </View>

            {/* Total */}
            <View className="mt-3 pt-3" style={{ borderTopWidth: 0 }}>
                <DashedRule />
                <View className="flex-row items-center justify-between mt-3">
                    <Text style={{ color: INK, fontSize: 17, fontWeight: '800' }}>TOTAL:</Text>
                    <Text style={{ color: INK, fontSize: 17, fontWeight: '800', fontVariant: ['tabular-nums'] }}>
                        {formatCurrency(sale.total)}
                    </Text>
                </View>
            </View>

            {/* Footer */}
            <View
                className="items-center mt-5 pt-3.5"
                style={{ borderTopWidth: 2, borderColor: RULE }}
            >
                <Text style={{ color: INK, fontSize: 11 }}>Gracias por su compra</Text>
                <Text style={{ color: SUB, fontSize: 10, marginTop: 4 }}>
                    *** Documento no válido como factura ***
                </Text>
            </View>
        </View>
    )
}
