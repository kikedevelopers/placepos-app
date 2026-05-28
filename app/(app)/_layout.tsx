import { View } from 'react-native'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { AppHeader } from '@/components/AppHeader'
import { AppTabBar } from '@/components/AppTabBar'

export default function AppLayout() {
    return (
        <View className="flex-1 bg-background">
            <StatusBar style="dark" />
            <AppHeader />
            <View className="flex-1">
                <Slot />
            </View>
            <AppTabBar />
        </View>
    )
}
