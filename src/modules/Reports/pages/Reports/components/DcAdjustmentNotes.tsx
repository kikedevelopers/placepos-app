import { Text, View } from 'react-native'
import { FileText } from 'lucide-react-native'
import { DailyClosure } from '@/api/requests/reports'
import { formatCurrency } from '@/utils/numbers'
import { SectionBlock } from './SectionBlock'
import { Badge } from './Badge'

export const DcAdjustmentNotes = ({ dc }: { dc: DailyClosure }) => {
    if (dc.adjustmentNotes.length === 0) return null
    const s = dc.adjustmentNotesSummary

    return (
        <SectionBlock
            icon={FileText}
            accent="warning"
            title="Notas de ajuste"
            subtitle="Facturas de otros días — informativo"
        >
            <View className="flex-row gap-2 mb-3">
                <Badge label={`− ${formatCurrency(s.totalCredit)} crédito`} tone="destructive" />
                <Badge label={`+ ${formatCurrency(s.totalDebit)} débito`} tone="success" />
            </View>
            {dc.adjustmentNotes.map((note, i) => {
                const isCredit = note.noteType === 'CREDIT'
                return (
                    <View key={`${note.noteNumber}-${i}`} className="py-2 border-t border-border/60">
                        <View className="flex-row items-center justify-between">
                            <Text className="text-foreground text-xs font-semibold">
                                {note.noteNumber}
                            </Text>
                            <Badge
                                label={isCredit ? 'Crédito' : 'Débito'}
                                tone={isCredit ? 'destructive' : 'success'}
                            />
                        </View>
                        <View className="flex-row items-center justify-between mt-1">
                            <Text
                                className="text-muted-foreground text-[11px] flex-1 pr-3"
                                numberOfLines={1}
                            >
                                Factura {note.originalInvoiceNumber} · {note.customerName}
                            </Text>
                            <Text
                                className={`text-xs font-semibold ${isCredit ? 'text-destructive' : 'text-success'}`}
                            >
                                {isCredit ? '−' : '+'} {formatCurrency(note.total)}
                            </Text>
                        </View>
                    </View>
                )
            })}
        </SectionBlock>
    )
}
