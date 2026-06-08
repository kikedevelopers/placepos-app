import { Platform } from 'react-native'
import { isLiquidGlassAvailable } from 'expo-glass-effect'

/**
 * Indica si el equipo soporta la barra/elementos Liquid Glass nativos.
 *
 * `isLiquidGlassAvailable()` solo devuelve `true` cuando se cumplen TODAS:
 *   1. El dispositivo corre iOS 26+.
 *   2. La app fue compilada con el SDK de iOS 26 (Xcode 26). Un binario
 *      compilado con un SDK anterior corre en "modo compatibilidad" y reporta
 *      `false` aunque el iPhone tenga iOS 26.
 *   3. El módulo nativo `expo-glass-effect` está incluido en el binario (hay
 *      que recompilar el dev build tras instalarlo; recargar el JS no basta).
 *
 * El try/catch evita que un binario sin el módulo nativo tumbe la app.
 */
const detect = (): boolean => {
    if (Platform.OS !== 'ios') return false
    try {
        return isLiquidGlassAvailable()
    } catch {
        return false
    }
}

export const SUPPORTS_LIQUID_GLASS = detect()

// Diagnóstico temporal — revisar en la consola de Metro y luego eliminar.
console.log(
    `[liquid-glass] os=${Platform.OS} version=${String(Platform.Version)} supports=${SUPPORTS_LIQUID_GLASS}`
)
