import { View } from 'react-native'
import { Package } from 'lucide-react-native'
import { TodaySummary } from '@/api/requests/dashboard'
import { formatCurrency } from '@/utils/numbers'
import { SectionBlock } from './SectionBlock'
import { LineRow } from './LineRow'
import { Badge } from './Badge'

export const DcPurchases = ({ today }: { today: TodaySummary }) => {
    const p = today.purchases

    return (
        <SectionBlock
            icon={Package}
            accent="info"
            title="Compras del día"
            subtitle="Reposición de inventario"
            right={<Badge label={`${p.count} compra(s)`} tone="info" />}
        >
            <LineRow label="Total comprado" value={formatCurrency(p.total)} />
            <LineRow label="Abonos en efectivo" value={formatCurrency(p.paymentsCash)} indent />
            <LineRow label="Abonos por consignación" value={formatCurrency(p.paymentsTransfer)} indent />
            <View className="border-t border-border/60 mt-1">
                <LineRow
                    label="Total abonado hoy"
                    value={formatCurrency(p.paymentsTotal)}
                    tone="primary"
                    bold
                />
            </View>
            <LineRow
                label="Deuda con proveedores"
                value={formatCurrency(p.supplierDebt)}
                tone={p.supplierDebt > 0 ? 'liability' : 'asset'}
            />
        </SectionBlock>
    )
}
