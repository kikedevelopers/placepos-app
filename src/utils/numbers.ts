const DEFAULT_CURRENCY = 'COP'
const DEFAULT_LOCALE = 'es-CO'
const DEFAULT_DECIMALS = 2

/**
 * Formato de moneda alineado con placepos (COP / es-CO, sin decimales mínimos).
 * Redondea con Math.round a `decimals` para mostrar; los valores llegan ya
 * calculados desde el backend.
 */
export const formatCurrency = (
    value: number | string | undefined | null,
    decimals: number = DEFAULT_DECIMALS
): string => {
    const numeric = typeof value === 'string' ? Number(value) : value
    const safe = Number.isFinite(numeric) ? (numeric as number) : 0

    return new Intl.NumberFormat(DEFAULT_LOCALE, {
        style: 'currency',
        currency: DEFAULT_CURRENCY,
        minimumFractionDigits: 0,
        maximumFractionDigits: decimals
    }).format(safe)
}
