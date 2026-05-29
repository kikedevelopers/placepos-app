import { SUPPORTS_LIQUID_GLASS } from '@/hooks/useLiquidGlass'
import { ClassicTabBar } from './tabbar/ClassicTabBar'
import { LiquidGlassTabBar } from './tabbar/LiquidGlassTabBar'

/**
 * Selecciona la barra de navegación según el equipo:
 * - iOS 26+ (Apple actualizado) → barra flotante Liquid Glass nativa.
 * - Android e iOS anteriores     → barra clásica actual (sin cambios).
 */
export const AppTabBar = () =>
    SUPPORTS_LIQUID_GLASS ? <LiquidGlassTabBar /> : <ClassicTabBar />
