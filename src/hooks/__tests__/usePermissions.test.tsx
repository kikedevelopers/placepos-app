import React from 'react'
import TestRenderer, { act } from 'react-test-renderer'

const mockUseProfile = jest.fn()
const mockAuthState: { user: { type: string } | null } = { user: null }

jest.mock('@/hooks/useProfile', () => ({ useProfile: () => mockUseProfile() }))
jest.mock('@/store/useAuthStore', () => ({
    // Replica la firma `useAuthStore((s) => ...)` invocando el selector con el estado simulado.
    useAuthStore: (selector: (s: typeof mockAuthState) => unknown) => selector(mockAuthState)
}))

import { usePermissions } from '@/hooks/usePermissions'
import type { ResolvedPermissions } from '@/lib/permissions'

const renderUsePermissions = (): ResolvedPermissions => {
    let result!: ResolvedPermissions
    const Probe = () => {
        result = usePermissions()
        return null
    }
    act(() => {
        TestRenderer.create(<Probe />)
    })
    return result
}

const profileResponse = (type: string, permissions: string[]) => ({
    data: { payload: { user_profile: { type, permissions } } }
})

beforeEach(() => {
    mockUseProfile.mockReset()
    mockAuthState.user = null
})

describe('usePermissions', () => {
    it('Vendedor (POS + Ventas) no ve inventario ni gastos', () => {
        mockUseProfile.mockReturnValue(
            profileResponse('employee', ['canAccessPOS', 'canAccessSalesReport'])
        )
        const r = renderUsePermissions()
        expect(r.userType).toBe('employee')
        expect(r.isAdmin).toBe(false)
        expect(r.canAccessPOS).toBe(true)
        expect(r.canAccessSalesReport).toBe(true)
        expect(r.canAccessInventory).toBe(false)
        expect(r.canAccessExpenses).toBe(false)
        expect(r.can('canAccessInventory')).toBe(false)
    })

    it('Cajero ve inventario y gastos', () => {
        mockUseProfile.mockReturnValue(
            profileResponse('employee', [
                'canAccessPOS',
                'canAccessSalesReport',
                'canAccessInventory',
                'canAccessExpenses'
            ])
        )
        const r = renderUsePermissions()
        expect(r.canAccessInventory).toBe(true)
        expect(r.canAccessExpenses).toBe(true)
        expect(r.canAccessDashboard).toBe(false)
    })

    it('owner ve todo aunque el array de permisos venga vacío', () => {
        mockUseProfile.mockReturnValue(profileResponse('owner', []))
        const r = renderUsePermissions()
        expect(r.isAdmin).toBe(true)
        expect(r.canAccessDashboard).toBe(true)
        expect(r.canAccessInventory).toBe(true)
        expect(r.canAccessExpenses).toBe(true)
        expect(r.canAccessPOS).toBe(true)
    })

    it('usa el type del store como fallback mientras el perfil no ha cargado', () => {
        mockUseProfile.mockReturnValue({ data: undefined })
        mockAuthState.user = { type: 'owner' }
        const r = renderUsePermissions()
        expect(r.userType).toBe('owner')
        expect(r.isAdmin).toBe(true)
    })
})
