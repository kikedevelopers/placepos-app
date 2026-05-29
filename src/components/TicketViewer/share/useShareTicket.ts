import { RefObject, useState } from 'react'
import { Alert, View } from 'react-native'
import * as Print from 'expo-print'
import * as Sharing from 'expo-sharing'
import { captureRef } from 'react-native-view-shot'
import type { CompanyProfile } from '@/api/requests/authentication/types'
import type { SaleDetail } from '@/api/requests/sales'
import { buildTicketPdfHtml } from './ticketPdfHtml'

export type ShareFormat = 'image' | 'pdf'

const shareFile = async (uri: string, mimeType: string, uti: string) => {
    if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('No disponible', 'Compartir no está disponible en este dispositivo.')
        return
    }
    await Sharing.shareAsync(uri, { mimeType, dialogTitle: 'Compartir ticket', UTI: uti })
}

/**
 * Exporta el ticket como imagen (captura del recibo, igual que placepos) o como
 * PDF (con el diseño de placepos vía expo-print) y abre el share sheet nativo,
 * que permite compartir o guardar en el dispositivo.
 */
export const useShareTicket = () => {
    const [exporting, setExporting] = useState<ShareFormat | null>(null)

    const shareAsImage = async (receiptRef: RefObject<View | null>) => {
        if (exporting || !receiptRef.current) return
        setExporting('image')
        try {
            const uri = await captureRef(receiptRef, {
                format: 'png',
                quality: 1,
                result: 'tmpfile'
            })
            await shareFile(uri, 'image/png', 'public.png')
        } catch {
            Alert.alert('Error', 'No se pudo generar la imagen del ticket.')
        } finally {
            setExporting(null)
        }
    }

    const shareAsPdf = async (sale: SaleDetail, company: CompanyProfile | null) => {
        if (exporting) return
        setExporting('pdf')
        try {
            const html = buildTicketPdfHtml(sale, company)
            const { uri } = await Print.printToFileAsync({ html, base64: false })
            await shareFile(uri, 'application/pdf', 'com.adobe.pdf')
        } catch {
            Alert.alert('Error', 'No se pudo generar el PDF del ticket.')
        } finally {
            setExporting(null)
        }
    }

    return { exporting, shareAsImage, shareAsPdf }
}
