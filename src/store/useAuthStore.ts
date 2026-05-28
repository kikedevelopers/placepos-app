import { create } from 'zustand'
import type { AuthUser } from '@/api/requests/authentication/types'

type AuthState = {
    token: string | null
    user: AuthUser | null
    isHydrated: boolean
    setToken: (token: string | null) => void
    setUser: (user: AuthUser | null) => void
    setHydrated: (hydrated: boolean) => void
    reset: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    token: null,
    user: null,
    isHydrated: false,
    setToken: (token) => set({ token }),
    setUser: (user) => set({ user }),
    setHydrated: (isHydrated) => set({ isHydrated }),
    reset: () => set({ token: null, user: null })
}))
