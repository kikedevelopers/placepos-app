import { useState } from 'react'
import { Platform, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { LinearGradient } from 'expo-linear-gradient'
import * as Haptics from 'expo-haptics'
import { Building2, Settings } from 'lucide-react-native'
import { PressableScale } from '@/components'
import { SettingsSheet } from '@/components/SettingsSheet'
import { useProfile } from '@/hooks/useProfile'
import { useAuthStore } from '@/store/useAuthStore'

const ROLE_LABELS: Record<string, string> = {
    superadmin: 'Administrador',
    owner: 'Propietario',
    manager: 'Gerente',
    employee: 'Empleado'
}

const greeting = (): string => {
    const h = new Date().getHours()
    if (h < 12) return 'Buenos días'
    if (h < 19) return 'Buenas tardes'
    return 'Buenas noches'
}

const initialsOf = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean)
    const initials = parts.slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')
    return initials || 'U'
}

export const AppHeader = () => {
    const insets = useSafeAreaInsets()
    const [menuOpen, setMenuOpen] = useState(false)
    const { data } = useProfile()
    const storeUser = useAuthStore((s) => s.user)

    const profile = data?.payload?.user_profile
    const name =
        [profile?.name ?? storeUser?.name, profile?.lastname ?? storeUser?.lastname]
            .filter(Boolean)
            .join(' ')
            .trim() || 'Usuario'
    const company = data?.payload?.company_profile?.primary?.name ?? ''
    const type = profile?.type ?? storeUser?.type ?? ''

    const openMenu = () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
        setMenuOpen(true)
    }

    return (
        <View
            style={{
                paddingTop: insets.top,
                shadowColor: 'hsl(222, 47%, 11%)',
                shadowOpacity: 0.04,
                shadowRadius: 10,
                shadowOffset: { width: 0, height: 4 },
                elevation: 3
            }}
            className="bg-card border-b border-border/70"
        >
            <View className="flex-row items-center gap-3 px-5 pt-2.5 pb-3">
                <View
                    style={{
                        borderRadius: 999,
                        shadowColor: 'hsl(217, 91%, 50%)',
                        shadowOpacity: 0.3,
                        shadowRadius: 10,
                        shadowOffset: { width: 0, height: 5 },
                        elevation: 5
                    }}
                >
                    <LinearGradient
                        colors={['hsl(213, 94%, 60%)', 'hsl(221, 83%, 45%)']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            width: 44,
                            height: 44,
                            borderRadius: 999,
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <Text className="text-white font-bold text-sm">{initialsOf(name)}</Text>
                    </LinearGradient>
                </View>

                <View className="flex-1">
                    <Text className="text-muted-foreground text-xs">{greeting()},</Text>
                    <Text
                        className="text-foreground text-base font-bold"
                        style={{ letterSpacing: -0.3 }}
                        numberOfLines={1}
                    >
                        {name}
                    </Text>
                    <View className="flex-row items-center gap-1.5 mt-0.5">
                        {company ? (
                            <>
                                <Building2 size={11} color="hsl(215, 16%, 47%)" strokeWidth={2} />
                                <Text className="text-muted-foreground text-[11px]" numberOfLines={1}>
                                    {company}
                                </Text>
                            </>
                        ) : null}
                        <View
                            className="rounded-full px-2 py-0.5"
                            style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                        >
                            <Text className="text-primary text-[10px] font-semibold">
                                {ROLE_LABELS[type] ?? 'Usuario'}
                            </Text>
                        </View>
                    </View>
                </View>

                <PressableScale
                    onPress={openMenu}
                    hitSlop={8}
                    className="w-10 h-10 items-center justify-center rounded-xl bg-secondary border border-border"
                >
                    <Settings size={18} color="hsl(215, 16%, 47%)" strokeWidth={2} />
                </PressableScale>
            </View>

            <SettingsSheet visible={menuOpen} onClose={() => setMenuOpen(false)} />
        </View>
    )
}
