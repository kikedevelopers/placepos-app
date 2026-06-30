// El config del tab bar importa iconos de lucide-react-native sólo para
// renderizar; aquí probamos la lógica pura de distribución, así que lo
// mockeamos para no depender del runtime nativo del icono.
jest.mock('lucide-react-native', () => ({
    BarChart3: () => null,
    Boxes: () => null,
    Home: () => null,
    Receipt: () => null,
    ShoppingCart: () => null
}))

import { buildTabLayout } from '@/components/tabbar/config'
import { buildPermissions } from '@/lib/permissions'

const layoutFor = (type: string, permissions: string[] = []) => {
    const { can } = buildPermissions({ type, permissions })
    const { left, right, showPos } = buildTabLayout(can)
    return {
        showPos,
        labels: [...left, ...right].map((t) => t.label),
        leftLabels: left.map((t) => t.label),
        rightLabels: right.map((t) => t.label)
    }
}

describe('buildTabLayout', () => {
    it('owner ve todas las pestañas con el POS al centro (2 + POS + 2)', () => {
        const l = layoutFor('owner')
        expect(l.showPos).toBe(true)
        expect(l.leftLabels).toEqual(['Inicio', 'Reportes'])
        expect(l.rightLabels).toEqual(['Inventario', 'Gastos'])
    })

    it('Vendedor (POS + Ventas) sólo ve Reportes y el POS', () => {
        const l = layoutFor('employee', ['canAccessPOS', 'canAccessSalesReport'])
        expect(l.showPos).toBe(true)
        expect(l.labels).toEqual(['Reportes'])
        // Reacomoda: oculta Inicio, Inventario y Gastos.
        expect(l.labels).not.toContain('Inventario')
        expect(l.labels).not.toContain('Gastos')
        expect(l.labels).not.toContain('Inicio')
    })

    it('Cajero (POS + Ventas + Inventario + Gastos) ve esas 3 normales + POS', () => {
        const l = layoutFor('employee', [
            'canAccessPOS',
            'canAccessSalesReport',
            'canAccessInventory',
            'canAccessExpenses'
        ])
        expect(l.showPos).toBe(true)
        expect(l.labels).toEqual(['Reportes', 'Inventario', 'Gastos'])
        // 3 visibles repartidas: 2 a la izquierda, 1 a la derecha.
        expect(l.leftLabels).toEqual(['Reportes', 'Inventario'])
        expect(l.rightLabels).toEqual(['Gastos'])
    })

    it('sin canAccessPOS no se muestra el botón central y todo va en una fila', () => {
        const l = layoutFor('employee', ['canAccessSalesReport', 'canAccessInventory'])
        expect(l.showPos).toBe(false)
        expect(l.leftLabels).toEqual(['Reportes', 'Inventario'])
        expect(l.rightLabels).toEqual([])
    })

    it('empleado sin permisos no ve ninguna pestaña', () => {
        const l = layoutFor('employee', [])
        expect(l.showPos).toBe(false)
        expect(l.labels).toEqual([])
    })
})
