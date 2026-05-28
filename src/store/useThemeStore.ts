import { create } from 'zustand'

export type ThemeMode = 'light' | 'dark'

type ThemeState = {
    mode: ThemeMode
    setMode: (mode: ThemeMode) => void
}

// Preferencia de tema. Por ahora solo persiste la elección del usuario; la
// activación visual completa (dark mode en todas las pantallas) se hará en un
// paso dedicado, ya que el resto de la UI aún usa colores claros fijos.
export const useThemeStore = create<ThemeState>((set) => ({
    mode: 'light',
    setMode: (mode) => set({ mode })
}))
