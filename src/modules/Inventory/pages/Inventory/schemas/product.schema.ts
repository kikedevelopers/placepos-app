import { z } from 'zod'
import { parseDecimal } from '@/utils/numbers'

const BARCODE_REGEX = /^[a-zA-Z0-9]*$/

// Campos numéricos como string (inputs de texto): se validan no negativos y con
// el máximo de decimales que acepta el backend (cost/price 2, stock 4). Se acepta
// coma o punto como separador decimal (el teclado decimal en es-CO usa coma).
const decimalField = (maxDec: number) =>
    z
        .string()
        .trim()
        .min(1, 'Requerido')
        .refine((v) => {
            const n = parseDecimal(v)
            return !isNaN(n) && n >= 0
        }, 'Número inválido (≥ 0)')
        .refine((v) => {
            const decimals = v.replace(',', '.').split('.')[1]
            return !decimals || decimals.length <= maxDec
        }, `Máximo ${maxDec} decimales`)

export const productSchema = z
    .object({
        name: z.string().trim().min(1, 'El nombre es requerido').max(150, 'Máximo 150 caracteres'),
        sku_code: z.string().trim().max(50, 'Máximo 50 caracteres'),
        bar_code: z
            .string()
            .trim()
            .max(50, 'Máximo 50 caracteres')
            .regex(BARCODE_REGEX, 'Solo se permiten letras y números'),
        description: z.string().trim().max(500, 'Máximo 500 caracteres'),
        category_id: z.number().nullable(),
        packaging_id: z.number().nullable(),
        show_in_pos: z.boolean(),
        is_purchasable: z.boolean(),
        stock: decimalField(4),
        cost: decimalField(2),
        sale_price: decimalField(2)
    })
    .superRefine((data, ctx) => {
        if (parseDecimal(data.sale_price) < parseDecimal(data.cost)) {
            ctx.addIssue({
                code: 'custom',
                path: ['sale_price'],
                message: 'El precio de venta debe ser mayor o igual al costo'
            })
        }
    })

export type ProductFormData = z.infer<typeof productSchema>
