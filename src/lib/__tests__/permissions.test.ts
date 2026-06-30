import { buildPermissions, filterByPermission, type PermissionKey } from '@/lib/permissions'

const profile = (type: string, permissions: string[] = []) => ({ type, permissions })

describe('buildPermissions', () => {
    it('sin perfil deniega todo y deja userType/isAdmin en falsy', () => {
        const r = buildPermissions(null)
        expect(r.userType).toBeNull()
        expect(r.isAdmin).toBe(false)
        expect(r.canAccessPOS).toBe(false)
        expect(r.canAccessSettings).toBe(false)
        expect(r.can('canAccessInventory')).toBe(false)
    })

    it('mapea cada key del array a su canAccessX y deja las demás en false', () => {
        const r = buildPermissions(profile('employee', ['canAccessPOS', 'canAccessInventory']))
        expect(r.canAccessPOS).toBe(true)
        expect(r.canAccessInventory).toBe(true)
        expect(r.canAccessSettings).toBe(false)
        expect(r.canAccessExpenses).toBe(false)
        expect(r.isAdmin).toBe(false)
    })

    it('un perfil sin la propiedad permissions no rompe (fallback a vacío)', () => {
        const r = buildPermissions({ type: 'employee' })
        expect(r.canAccessPOS).toBe(false)
        expect(r.isAdmin).toBe(false)
    })

    it('owner es admin y tiene acceso total aunque el array venga vacío', () => {
        const r = buildPermissions(profile('owner', []))
        expect(r.isAdmin).toBe(true)
        expect(r.canAccessDashboard).toBe(true)
        expect(r.canAccessSettings).toBe(true)
        expect(r.canAccessPOS).toBe(true)
        expect(r.can('canAccessSuppliers')).toBe(true)
    })

    it('superadmin también es admin con acceso total', () => {
        const r = buildPermissions(profile('superadmin', []))
        expect(r.isAdmin).toBe(true)
        expect(r.canAccessEmployees).toBe(true)
    })

    it('Vendedor (POS + Ventas) no ve inventario ni gastos', () => {
        const r = buildPermissions(profile('employee', ['canAccessPOS', 'canAccessSalesReport']))
        expect(r.canAccessPOS).toBe(true)
        expect(r.canAccessSalesReport).toBe(true)
        expect(r.canAccessInventory).toBe(false)
        expect(r.canAccessExpenses).toBe(false)
        expect(r.canAccessDashboard).toBe(false)
    })

    it('Cajero sí ve inventario y gastos', () => {
        const r = buildPermissions(
            profile('employee', [
                'canAccessPOS',
                'canAccessSalesReport',
                'canAccessInventory',
                'canAccessExpenses'
            ])
        )
        expect(r.canAccessInventory).toBe(true)
        expect(r.canAccessExpenses).toBe(true)
        // No le dieron Inicio.
        expect(r.canAccessDashboard).toBe(false)
    })
})

describe('filterByPermission', () => {
    const items: { permission: PermissionKey; id: string }[] = [
        { permission: 'canAccessDashboard', id: 'inicio' },
        { permission: 'canAccessInventory', id: 'inventario' }
    ]

    it('deja sólo los permitidos según can', () => {
        const can = (k: PermissionKey) => k === 'canAccessInventory'
        expect(filterByPermission(items, can).map((i) => i.id)).toEqual(['inventario'])
    })

    it('owner (can siempre true) ve todos', () => {
        expect(filterByPermission(items, () => true)).toHaveLength(2)
    })
})
