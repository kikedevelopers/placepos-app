import { ScrollView, View } from 'react-native'
import { FadeInUp } from '@/components'
import { QuickActions } from './components/QuickActions'
import { SectionHeader } from './components/SectionHeader'
import { MonthGoalCard } from './components/MonthGoalCard'
import { DaySummaryCard } from './components/DaySummaryCard'

const Dashboard = () => {
    return (
        <ScrollView
            contentContainerClassName="px-5 pt-4 pb-8 gap-6"
            showsVerticalScrollIndicator={false}
        >
            <FadeInUp index={0}>
                <View>
                    <SectionHeader title="Accesos rápidos" />
                    <QuickActions />
                </View>
            </FadeInUp>

            <FadeInUp index={1}>
                <MonthGoalCard />
            </FadeInUp>

            <FadeInUp index={2}>
                <DaySummaryCard />
            </FadeInUp>
        </ScrollView>
    )
}

export default Dashboard
