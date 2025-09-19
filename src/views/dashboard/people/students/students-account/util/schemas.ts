import { z } from 'zod'

// Fee item schema for individual fee entries
export const feeItemSchema = z.object({
    feetype: z.string().min(1, 'Fee type is required'),
    amount: z.string().min(1, 'Amount is required'),
    discount: z.string().optional().default('0'),
    discount_amount: z.string().optional(),
})

// Invoice creation schema
export const invoiceSchema = z.object({
    student_id: z.number().min(1, 'Student ID is required'),
    fullname: z.string().min(1, 'Full name is required'),
    admission_number: z.string().min(1, 'Admission number is required'),
    class: z.string().min(1, 'Class is required'),
    due_date: z.string().min(1, 'Due date is required'),
    fee: z.array(feeItemSchema).min(1, 'At least one fee item is required'),
})

export type FeeItem = z.infer<typeof feeItemSchema>
export type InvoiceFormData = z.infer<typeof invoiceSchema>