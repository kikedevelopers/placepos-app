import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import { BlurView } from 'expo-blur'
import { LinearGradient } from 'expo-linear-gradient'
import { AlertCircle, Lock, User } from 'lucide-react-native'
import { AuroraBackground } from './components/AuroraBackground'
import { AuthField } from './components/AuthField'
import { BrandMark } from './components/BrandMark'
import { StaggerFadeIn } from './components/StaggerFadeIn'
import { SubmitButton } from './components/SubmitButton'
import { useLoginForm } from './hooks/useLoginForm'

const Login = () => {
    const { control, errors, isSubmitting, loginError, clearError, onSubmit } = useLoginForm()

    const userInvalid = !!errors.username || loginError.type === 'user'
    const passwordInvalid = !!errors.password || loginError.type === 'password'
    const hasBanner = !!loginError.message

    return (
        <View className="flex-1 bg-background">
            <StatusBar style="dark" />
            <AuroraBackground />

            <SafeAreaView className="flex-1" edges={['top', 'bottom']}>
                <KeyboardAvoidingView
                    className="flex-1"
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                >
                    <ScrollView
                        contentContainerClassName="flex-grow items-center justify-center px-6 py-12"
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <View className="w-full max-w-sm">
                            <StaggerFadeIn index={0} className="mb-8">
                                <BrandMark />
                            </StaggerFadeIn>

                            <View
                                style={{
                                    borderRadius: 24,
                                    shadowColor: 'hsl(222, 47%, 11%)',
                                    shadowOpacity: 0.08,
                                    shadowRadius: 30,
                                    shadowOffset: { width: 0, height: 16 },
                                    elevation: 8
                                }}
                            >
                                <View
                                    style={{
                                        borderRadius: 24,
                                        overflow: 'hidden',
                                        borderWidth: 1,
                                        borderColor: 'hsla(0, 0%, 100%, 0.7)'
                                    }}
                                >
                                    <BlurView
                                        intensity={Platform.OS === 'ios' ? 40 : 60}
                                        tint="light"
                                        style={{ padding: 24 }}
                                    >
                                        <View
                                            style={[
                                                StyleSheet.absoluteFill,
                                                { backgroundColor: 'hsla(0, 0%, 100%, 0.5)' }
                                            ]}
                                        />
                                        <LinearGradient
                                            colors={['hsla(0, 0%, 100%, 0.6)', 'hsla(0, 0%, 100%, 0)']}
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                right: 0,
                                                height: 56
                                            }}
                                            pointerEvents="none"
                                        />

                                        <View className="gap-5">
                                            <StaggerFadeIn index={1}>
                                                <AuthField
                                                    control={control}
                                                    name="username"
                                                    label="Usuario"
                                                    placeholder="Correo o nombre de usuario"
                                                    icon={User}
                                                    invalid={userInvalid}
                                                    errorMessage={errors.username?.message}
                                                    autoComplete="username"
                                                    onInteract={clearError}
                                                />
                                            </StaggerFadeIn>

                                            <StaggerFadeIn index={2}>
                                                <AuthField
                                                    control={control}
                                                    name="password"
                                                    label="Contraseña"
                                                    placeholder="••••••••"
                                                    icon={Lock}
                                                    secure
                                                    invalid={passwordInvalid}
                                                    errorMessage={errors.password?.message}
                                                    autoComplete="password"
                                                    onInteract={clearError}
                                                />
                                            </StaggerFadeIn>

                                            {hasBanner ? (
                                                <StaggerFadeIn index={3}>
                                                    <View
                                                        className="flex-row items-start gap-2 rounded-xl px-3 py-2.5"
                                                        style={{
                                                            backgroundColor: 'hsla(0, 84%, 55%, 0.10)',
                                                            borderWidth: 1,
                                                            borderColor: 'hsla(0, 84%, 55%, 0.30)'
                                                        }}
                                                    >
                                                        <AlertCircle
                                                            size={15}
                                                            color="hsl(0, 84%, 55%)"
                                                        />
                                                        <Text className="text-destructive text-xs flex-1 leading-4">
                                                            {loginError.message}
                                                        </Text>
                                                    </View>
                                                </StaggerFadeIn>
                                            ) : null}

                                            <StaggerFadeIn index={hasBanner ? 4 : 3} className="mt-1">
                                                <SubmitButton
                                                    loading={isSubmitting}
                                                    label="Ingresar"
                                                    loadingLabel="Ingresando..."
                                                    onPress={onSubmit}
                                                />
                                            </StaggerFadeIn>
                                        </View>
                                    </BlurView>
                                </View>
                            </View>

                            <StaggerFadeIn index={hasBanner ? 5 : 4}>
                                <Text
                                    className="text-muted-foreground/60 text-xs text-center mt-7"
                                    style={{ letterSpacing: 0.2 }}
                                >
                                    Sistema de Punto de Venta Informativo
                                </Text>
                            </StaggerFadeIn>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    )
}

export default Login
