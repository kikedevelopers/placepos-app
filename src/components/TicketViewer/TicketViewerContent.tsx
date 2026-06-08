import { useRef, useState } from 'react'
import { Pressable, Text, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { GlassView } from 'expo-glass-effect'
import Animated, {
    Extrapolation,
    interpolate,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue
} from 'react-native-reanimated'
import { Share2, X } from 'lucide-react-native'
import { FadeInUp } from '@/components/FadeInUp'
import { PressableScale } from '@/components/PressableScale'
import { PrimaryButton } from '@/components/PrimaryButton'
import { ScreenState } from '@/components/ScreenState'
import { useProfile } from '@/hooks/useProfile'
import { useUserRole } from '@/hooks/useUserRole'
import { SUPPORTS_LIQUID_GLASS } from '@/hooks/useLiquidGlass'
import { getErrorMessage } from '@/utils/errors'
import { useSaleDetail } from './useSaleDetail'
import { TicketHero } from './components/TicketHero'
import { TicketReceipt } from './components/TicketReceipt'
import { FinancialSummary } from './components/FinancialSummary'
import { TicketPayments } from './components/TicketPayments'
import { TicketCreditCard } from './components/TicketCreditCard'
import { TicketNoteCard } from './components/TicketNoteCard'
import { ShareSheet } from './components/ShareSheet'
import { useShareTicket } from './share/useShareTicket'

/** Botón cerrar fijo (siempre clickeable, también sobre el hero desvanecido). */
const CloseButton = ({ onClose, style }: { onClose: () => void; style?: object }) => (
    <View className="absolute right-4 z-30" style={style}>
        <PressableScale
            onPress={onClose}
            hitSlop={10}
            accessibilityLabel="Cerrar"
            className="h-9 w-9 items-center justify-center rounded-full bg-card border border-border"
            containerStyle={{
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 2 }
            }}
        >
            <X size={18} color="hsl(215, 16%, 40%)" strokeWidth={2.2} />
        </PressableScale>
    </View>
)

export const TicketViewerContent = ({
    ticketId,
    onClose
}: {
    ticketId: number | null
    onClose: () => void
}) => {
    const insets = useSafeAreaInsets()
    const scheme = useColorScheme()
    const reducedMotion = useReducedMotion()
    const desk = scheme === 'dark' ? 'hsl(222, 47%, 9%)' : 'hsl(214, 22%, 92%)'

    // Altura real del hero (para reservar el espacio del contenido y calcular
    // el rango de fade/parallax). Estimado inicial hasta el primer onLayout.
    const [heroHeight, setHeroHeight] = useState(200)
    const scrollY = useSharedValue(0)
    const onScroll = useAnimatedScrollHandler((e) => {
        scrollY.value = e.contentOffset.y
    })

    // El hero se desvanece y "se queda atrás" (parallax) al bajar; al subir
    // reaparece con la transición inversa, atada al scroll.
    const heroStyle = useAnimatedStyle(() => {
        const range = Math.max(heroHeight, 1)
        return {
            opacity: interpolate(scrollY.value, [0, range * 0.8], [1, 0], Extrapolation.CLAMP),
            transform: reducedMotion
                ? []
                : [
                      {
                          translateY: interpolate(
                              scrollY.value,
                              [0, range],
                              [0, -range * 0.4],
                              Extrapolation.CLAMP
                          )
                      }
                  ]
        }
    })

    const { data: sale, isLoading, isError, error } = useSaleDetail(ticketId)
    const { data: profile } = useProfile()
    const { role } = useUserRole()
    const company = profile?.payload?.company_profile?.primary ?? null

    // Igual que placepos: la ganancia/margen solo la ven owner/superadmin.
    // Durante el cold start (role null) no se oculta al caso común (owner).
    const canViewProfit = role == null || role === 'owner' || role === 'superadmin'

    // Compartir: selector imagen/PDF. La imagen se captura de un recibo
    // renderizado fuera de pantalla (fondo blanco, ancho fijo), igual que placepos.
    const receiptRef = useRef<View>(null)
    const [shareOpen, setShareOpen] = useState(false)
    const { exporting, shareAsImage, shareAsPdf } = useShareTicket()

    const handleShareImage = async () => {
        await shareAsImage(receiptRef)
        setShareOpen(false)
    }
    const handleSharePdf = async () => {
        if (!sale) return
        await shareAsPdf(sale, company)
        setShareOpen(false)
    }

    if (isLoading || (!sale && !isError)) {
        return (
            <View className="flex-1 bg-background">
                <CloseButton onClose={onClose} style={{ top: 12 }} />
                <ScreenState kind="loading" />
            </View>
        )
    }

    if (isError || !sale) {
        return (
            <View className="flex-1 bg-background">
                <CloseButton onClose={onClose} style={{ top: 12 }} />
                <ScreenState kind="error" message={getErrorMessage(error)} />
            </View>
        )
    }

    return (
        <View className="flex-1" style={{ backgroundColor: desk }}>
            {/* Hero detrás del contenido: el scroll pasa por encima. */}
            <Animated.View
                onLayout={(e) => setHeroHeight(e.nativeEvent.layout.height)}
                style={[{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 0 }, heroStyle]}
            >
                <TicketHero sale={sale} />
            </Animated.View>

            <CloseButton onClose={onClose} style={{ top: 8 }} />

            <Animated.ScrollView
                onScroll={onScroll}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
                style={{ backgroundColor: 'transparent' }}
                contentContainerStyle={{
                    paddingTop: heroHeight + 14,
                    paddingHorizontal: 16,
                    // Con la pastilla flotante (liquid glass) el contenido reserva
                    // espacio abajo para no quedar tapado; con el footer clásico no.
                    paddingBottom: SUPPORTS_LIQUID_GLASS ? insets.bottom + 84 : 16,
                    gap: 14
                }}
            >
                {/* El recibo: protagonista, "papel" con sombra premium. */}
                <FadeInUp index={0}>
                    <View
                        className="rounded-2xl overflow-hidden"
                        style={{
                            shadowColor: '#0f172a',
                            shadowOpacity: 0.16,
                            shadowRadius: 24,
                            shadowOffset: { width: 0, height: 12 },
                            elevation: 8
                        }}
                    >
                        <TicketReceipt sale={sale} company={company} />
                    </View>
                </FadeInUp>

                <FadeInUp index={1}>
                    <FinancialSummary sale={sale} canViewProfit={canViewProfit} />
                </FadeInUp>

                <FadeInUp index={2}>
                    <TicketPayments sale={sale} />
                </FadeInUp>

                {sale.credit ? (
                    <FadeInUp index={3}>
                        <TicketCreditCard credit={sale.credit} />
                    </FadeInUp>
                ) : null}

                {sale.notes ? (
                    <FadeInUp index={4}>
                        <TicketNoteCard note={sale.notes} />
                    </FadeInUp>
                ) : null}
            </Animated.ScrollView>

            {SUPPORTS_LIQUID_GLASS ? (
                // iOS con Liquid Glass: pastilla flotante nativa.
                <View
                    pointerEvents="box-none"
                    style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        alignItems: 'center',
                        paddingBottom: insets.bottom + 10
                    }}
                >
                    <GlassView
                        glassEffectStyle="regular"
                        isInteractive
                        style={{ borderRadius: 30, overflow: 'hidden' }}
                    >
                        <Pressable
                            onPress={() => setShareOpen(true)}
                            accessibilityRole="button"
                            className="flex-row items-center gap-2 px-7 py-3.5 active:opacity-80"
                        >
                            <Share2 size={18} color="hsl(217, 91%, 50%)" strokeWidth={2.4} />
                            <Text className="text-primary text-base font-semibold">
                                Compartir recibo
                            </Text>
                        </Pressable>
                    </GlassView>
                </View>
            ) : (
                // Android / iOS sin Liquid Glass: footer clásico.
                <View
                    className="border-t border-border/70 px-5 pt-3 bg-card"
                    style={{ paddingBottom: Math.max(insets.bottom, 12) }}
                >
                    <PrimaryButton
                        label="Compartir recibo"
                        onPress={() => setShareOpen(true)}
                        icon={Share2}
                    />
                </View>
            )}

            {/* Recibo fuera de pantalla para capturar como imagen (fondo blanco,
                ancho fijo). collapsable={false} para que sea capturable en Android. */}
            <View
                pointerEvents="none"
                style={{ position: 'absolute', left: -10000, top: 0, width: 380 }}
            >
                <View ref={receiptRef} collapsable={false} style={{ backgroundColor: '#ffffff' }}>
                    <TicketReceipt sale={sale} company={company} />
                </View>
            </View>

            <ShareSheet
                visible={shareOpen}
                exporting={exporting}
                onClose={() => setShareOpen(false)}
                onImage={handleShareImage}
                onPdf={handleSharePdf}
            />
        </View>
    )
}
