import { useState } from 'react'
import { View } from 'react-native'
import { FadeInUp } from '@/components'
import { SegmentedTabs } from './components/SegmentedTabs'
import { SalesReportView } from './views/SalesReportView'
import { CreditsReportView } from './views/CreditsReportView'
import { DailyClosureView } from './views/DailyClosureView'
import { CashiersReportView } from './views/CashiersReportView'

const TABS = ['Ventas', 'Créditos', 'Resumen', 'Cajeros']

const Reports = () => {
    const [tab, setTab] = useState(0)

    return (
        <View className="flex-1">
            <View className="px-5 pt-4 pb-1">
                <SegmentedTabs tabs={TABS} value={tab} onChange={setTab} />
            </View>
            <FadeInUp key={tab} index={0} className="flex-1">
                {tab === 0 ? <SalesReportView /> : null}
                {tab === 1 ? <CreditsReportView /> : null}
                {tab === 2 ? <DailyClosureView /> : null}
                {tab === 3 ? <CashiersReportView /> : null}
            </FadeInUp>
        </View>
    )
}

export default Reports
