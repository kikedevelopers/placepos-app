import { create } from 'zustand'

/**
 * Store global del TicketViewer. Permite abrir el detalle de un ticket desde
 * cualquier pantalla (Reportes, Home, Clientes, POS) sin prop-drilling:
 *
 *   useTicketViewer.getState().open(invoiceId)
 *
 * El `<TicketViewerHost />` se monta una sola vez en `(app)/_layout` y escucha
 * este store. `ticketId` es el id de la INVOICE (para una fila de tipo NOTE se
 * abre su `parentInvoiceId`).
 */
interface TicketViewerState {
    ticketId: number | null
    visible: boolean
    open: (ticketId: number) => void
    close: () => void
}

export const useTicketViewer = create<TicketViewerState>((set) => ({
    ticketId: null,
    visible: false,
    open: (ticketId) => set({ ticketId, visible: true }),
    close: () => set({ visible: false })
}))
