import { View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Slot } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { AppHeader } from '@/components/AppHeader'
import { AppTabBar } from '@/components/AppTabBar'
import { GLASS_BAR_HEIGHT } from '@/components/tabbar/config'
import { TicketViewerHost } from '@/components/TicketViewer'
import { SUPPORTS_LIQUID_GLASS } from '@/hooks/useLiquidGlass'
import { useRoleLanding } from '@/hooks/useRoleLanding'

export default function AppLayout() {
    const insets = useSafeAreaInsets()

    // Empleado no-owner aterriza directamente en Reportes al entrar (una vez).
    useRoleLanding()

    // La barra clásica ocupa su espacio en el flujo; la Liquid Glass flota
    // sobre el contenido, así que reservamos espacio abajo para que no lo tape.
    const contentPaddingBottom = SUPPORTS_LIQUID_GLASS
        ? insets.bottom + GLASS_BAR_HEIGHT + 20
        : 0

    return (
        <View className="flex-1 bg-background">
            <StatusBar style="dark" />
            <AppHeader />
            <View className="flex-1" style={{ paddingBottom: contentPaddingBottom }}>
                <Slot />
            </View>
            <AppTabBar />
            <TicketViewerHost />
        </View>
    )
}
