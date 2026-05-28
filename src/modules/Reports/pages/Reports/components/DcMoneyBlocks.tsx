import { View } from 'react-native'
import { FileWarning, HandCoins, ShoppingBag } from 'lucide-react-native'
import { DailyClosure } from '@/api/requests/reports'
import { formatCurrency } from '@/utils/numbers'
import { SectionBlock } from './SectionBlock'
import { LineRow } from './LineRow'

export const DcMoneyBlocks = ({ dc }: { dc: DailyClosure }) => {
    const cb = dc.creditsBreakdown

    return (
        <>
            <SectionBlock
                icon={ShoppingBag}
                accent="success"
                title="Ventas del día"
                subtitle="Ingresos por ventas directas"
            >
                <LineRow label="Efectivo recibido" value={formatCurrency(dc.cashSalesTotal)} tone="asset" />
                {dc.consignacionesDetalle.length > 0 ? (
                    dc.consignacionesDetalle.map((bank, i) => (
                        <LineRow
                            key={`${bank.bankName}-${i}`}
                            label={`Consignación — ${bank.bankName || 'Sin especificar'}`}
                            value={formatCurrency(bank.amount)}
                            tone="asset"
                            indent
                        />
                    ))
                ) : dc.consignacionesVentas > 0 ? (
                    <LineRow
                        label="Consignación"
                        value={formatCurrency(dc.consignacionesVentas)}
                        tone="asset"
                        indent
                    />
                ) : null}
                <View className="border-t border-border/60 mt-1">
                    <LineRow
                        label="Total Ventas del Día"
                        value={formatCurrency(dc.cashSalesTotal + dc.consignacionesVentas)}
                        bold
                    />
                </View>
                <LineRow
                    label="Rentabilidad"
                    value={`${formatCurrency(dc.salesProfit)} · ${dc.salesMargin.toFixed(1)}%`}
                    tone={dc.salesProfit >= 0 ? 'asset' : 'liability'}
                />
            </SectionBlock>

            <SectionBlock
                icon={HandCoins}
                accent="warning"
                title="Recaudo de cartera"
                subtitle="Abonos a créditos pendientes"
            >
                <LineRow label="Abonos en efectivo" value={formatCurrency(cb.abonosCash)} tone="asset" />
                {cb.abonosConsignacionDetalle.map((bank, i) => (
                    <LineRow
                        key={`${bank.bankName}-${i}`}
                        label={`Abono por consignación — ${bank.bankName || 'Sin especificar'}`}
                        value={formatCurrency(bank.amount)}
                        tone="asset"
                        indent
                    />
                ))}
                <View className="border-t border-border/60 mt-1">
                    <LineRow
                        label="Total Cartera Recogida"
                        value={formatCurrency(cb.abonosTotal)}
                        bold
                    />
                </View>
                <LineRow
                    label="Rentabilidad"
                    value={`${formatCurrency(dc.creditsProfit)} · ${dc.creditsMargin.toFixed(1)}%`}
                    tone={dc.creditsProfit >= 0 ? 'asset' : 'liability'}
                />
            </SectionBlock>

            <SectionBlock
                icon={FileWarning}
                accent="warning"
                title="Créditos generados hoy"
                subtitle="Pasivo — dinero por cobrar, no entra al recaudo"
            >
                <LineRow label="Cantidad" value={String(cb.newCreditsCount)} />
                <LineRow label="Valor total" value={formatCurrency(cb.newCreditsTotal)} tone="warning" bold />
            </SectionBlock>
        </>
    )
}
