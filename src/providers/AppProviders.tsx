import { QueryClientProvider } from '@tanstack/react-query'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { queryClient } from '@/api/queryClient'

type AppProvidersProps = {
    children: React.ReactNode
}

export const AppProviders = ({ children }: AppProvidersProps) => {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    )
}
