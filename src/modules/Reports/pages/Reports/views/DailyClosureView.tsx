import { ScrollView, Text, View } from 'react-native'
import { useTodaySummary } from '@/hooks/useTodaySummary'
import { getErrorMessage } from '@/utils/errors'
import { todayISO } from '@/utils/dates'
import { useDailyClosure } from '../hooks/useDailyClosure'
import { ReportState } from '../components/ReportState'
import { DcHeroKpis } from '../components/DcHeroKpis'
import { DcMoneyBlocks } from '../components/DcMoneyBlocks'
import { DcPatrimonial } from '../components/DcPatrimonial'
import { DcPurchases } from '../components/DcPurchases'
import { DcCashAccounts } from '../components/DcCashAccounts'
import { DcAdjustmentNotes } from '../components/DcAdjustmentNotes'

export const DailyClosureView = () => {
    const date = todayISO()
    const closure = useDailyClosure(date)
    const today = useTodaySummary()

    const dc = closure.data
    const summary = today.data

    return (
        <ScrollView
            contentContainerClassName="px-5 pt-3 pb-8"
            showsVerticalScrollIndicator={false}
        >
            {closure.isLoading ? (
                <ReportState kind="loading" />
            ) : closure.isError || !dc ? (
                <ReportState kind="error" message={getErrorMessage(closure.error)} />
            ) : (
                <View className="gap-4">
                    <DcHeroKpis dc={dc} today={summary} />
                    <DcMoneyBlocks dc={dc} />
                    {summary ? <DcPatrimonial today={summary} /> : null}
                    {summary ? <DcPurchases today={summary} /> : null}
                    {summary ? <DcCashAccounts today={summary} /> : null}
                    {!summary && today.isError ? (
                        <Text className="text-muted-foreground text-xs text-center px-4">
                            No se pudieron cargar patrimonio, compras ni saldos de cuentas.
                        </Text>
                    ) : null}
                    <DcAdjustmentNotes dc={dc} />
                </View>
            )}
        </ScrollView>
    )
}
