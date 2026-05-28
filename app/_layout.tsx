import '@/styles/global.css'

import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { AppProviders } from '@/providers/AppProviders'
import { AuthGate } from '@/providers/AuthGate'

export default function RootLayout() {
    return (
        <AppProviders>
            <AuthGate>
                <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="(app)" />
                    <Stack.Screen name="pos" />
                </Stack>
                <StatusBar style="auto" />
            </AuthGate>
        </AppProviders>
    )
}
