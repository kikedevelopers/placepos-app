import { useWindowDimensions } from 'react-native'

const TABLET_BREAKPOINT = 768

/**
 * Breakpoints simples para layout adaptativo (tablet vs móvil). `contentMaxWidth`
 * sirve para centrar el contenido en pantallas anchas y que no se estire.
 */
export const useResponsive = () => {
    const { width } = useWindowDimensions()
    const isTablet = width >= TABLET_BREAKPOINT
    return {
        width,
        isTablet,
        columns: isTablet ? 2 : 1,
        contentMaxWidth: isTablet ? 720 : undefined
    }
}
