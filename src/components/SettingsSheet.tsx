import { Modal, Platform, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Href, useRouter } from 'expo-router'
import * as Haptics from 'expo-haptics'
import { ChevronRight, LogOut, LucideIcon, Moon, Settings, Sun } from 'lucide-react-native'
import { FadeInUp } from '@/components'
import { useLogout } from '@/hooks/useLogout'
import { ThemeMode, useThemeStore } from '@/store/useThemeStore'

type SettingsSheetProps = {
    visible: boolean
    onClose: () => void
}

const PILL_SHADOW = {
    shadowColor: 'hsl(222, 47%, 11%)',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2
}

const MenuRow = ({
    icon: Icon,
    label,
    onPress,
    destructive = false
}: {
    icon: LucideIcon
    label: string
    onPress: () => void
    destructive?: boolean
}) => (
    <Pressable
        onPress={onPress}
        className="flex-row items-center justify-between py-3 active:opacity-70"
    >
        <View className="flex-row items-center gap-3">
            <View
                className="w-9 h-9 rounded-xl items-center justify-center"
                style={{
                    backgroundColor: destructive
                        ? 'hsla(0, 84%, 55%, 0.12)'
                        : 'hsla(215, 16%, 47%, 0.10)'
                }}
            >
                <Icon
                    size={18}
                    color={destructive ? 'hsl(0, 84%, 55%)' : 'hsl(215, 16%, 47%)'}
                    strokeWidth={2}
                />
            </View>
            <Text
                className={`text-sm font-medium ${destructive ? 'text-destructive' : 'text-foreground'}`}
            >
                {label}
            </Text>
        </View>
        {destructive ? null : <ChevronRight size={18} color="hsl(215, 16%, 60%)" />}
    </Pressable>
)

export const SettingsSheet = ({ visible, onClose }: SettingsSheetProps) => {
    const insets = useSafeAreaInsets()
    const router = useRouter()
    const logout = useLogout()
    const mode = useThemeStore((s) => s.mode)
    const setMode = useThemeStore((s) => s.setMode)

    const goTo = (path: Href) => {
        if (Platform.OS !== 'web') Haptics.selectionAsync()
        onClose()
        router.push(path)
    }

    const selectMode = (next: ThemeMode) => {
        if (Platform.OS !== 'web') Haptics.selectionAsync()
        setMode(next)
    }

    const handleLogout = () => {
        if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
        onClose()
        logout()
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <View className="flex-1 justify-end">
                <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} />
                <FadeInUp index={0} translateY={24} duration={260}>
                    <View
                        className="bg-card rounded-t-3xl px-5 pt-3"
                        style={{ paddingBottom: insets.bottom + 16 }}
                    >
                        <View className="self-center w-10 h-1 rounded-full bg-border mb-4" />
                        <Text className="text-foreground text-base font-bold mb-2">Ajustes</Text>

                        <View className="flex-row items-center justify-between py-3">
                            <View className="flex-row items-center gap-3">
                                <View
                                    className="w-9 h-9 rounded-xl items-center justify-center"
                                    style={{ backgroundColor: 'hsla(217, 91%, 50%, 0.12)' }}
                                >
                                    {mode === 'dark' ? (
                                        <Moon size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                                    ) : (
                                        <Sun size={18} color="hsl(217, 91%, 50%)" strokeWidth={2} />
                                    )}
                                </View>
                                <View>
                                    <Text className="text-foreground text-sm font-medium">Tema</Text>
                                    <Text className="text-muted-foreground text-[10px]">
                                        Modo oscuro próximamente
                                    </Text>
                                </View>
                            </View>
                            <View className="flex-row bg-secondary rounded-full p-1">
                                {(['light', 'dark'] as ThemeMode[]).map((m) => {
                                    const active = mode === m
                                    return (
                                        <Pressable
                                            key={m}
                                            onPress={() => selectMode(m)}
                                            className="active:opacity-80"
                                        >
                                            <View
                                                className={`px-3 py-1 rounded-full ${active ? 'bg-card' : ''}`}
                                                style={active ? PILL_SHADOW : undefined}
                                            >
                                                <Text
                                                    className={`text-xs font-semibold ${active ? 'text-foreground' : 'text-muted-foreground'}`}
                                                >
                                                    {m === 'light' ? 'Claro' : 'Oscuro'}
                                                </Text>
                                            </View>
                                        </Pressable>
                                    )
                                })}
                            </View>
                        </View>

                        <MenuRow
                            icon={Settings}
                            label="Ir a configuraciones"
                            onPress={() => goTo('/configuracion')}
                        />
                        <View className="h-px bg-border/60 my-1" />
                        <MenuRow
                            icon={LogOut}
                            label="Cerrar sesión"
                            destructive
                            onPress={handleLogout}
                        />
                    </View>
                </FadeInUp>
            </View>
        </Modal>
    )
}
