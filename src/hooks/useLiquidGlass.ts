import { Platform } from 'react-native'
import { isLiquidGlassAvailable } from 'expo-glass-effect'

/**
 * Indica si el equipo soporta la barra de navegación Liquid Glass nativa.
 *
 * `isLiquidGlassAvailable()` solo devuelve `true` en dispositivos Apple con
 * iOS 26+ (donde existe la API de UIGlassEffect). En Android y en versiones
 * de iOS anteriores devuelve `false`, por lo que esos equipos siguen usando
 * la barra clásica actual. El guard de `Platform.OS` evita invocar el módulo
 * nativo fuera de iOS.
 *
 * Es una constante a nivel de módulo porque el soporte no cambia durante la
 * vida de la app: se evalúa una sola vez.
 */
export const SUPPORTS_LIQUID_GLASS = Platform.OS === 'ios' && isLiquidGlassAvailable()
