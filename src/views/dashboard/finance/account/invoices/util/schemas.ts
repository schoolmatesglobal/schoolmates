import { z } from 'zod'

// Fee item schema for individual fee entries
// export const feeItemSchema = z.object({
//     feetype: z.string().min(1, 'Fee type is required'),
//     amount: z.string().min(1, 'Amount is required'),
//     discount: z.string().optional().default('0'),
//     discount_amount: z.string().optional(),
// })

// Invoice creation schema
export const registerInvoiceSchema = z.object({
    student_id: z.number().min(1, 'Student ID is required'),
    invoice_id: z.number().min(1, 'Invoice ID is required'),
    fullname: z.string().min(1, 'Full name is required'),
    admission_number: z.string().min(1, 'Admission number is required'),
    class: z.string().min(1, 'Class is required'),
    campus: z.string().min(1, 'Campus is required'),
    term: z.string().min(1, 'Term is required'),
    session: z.string().min(1, 'Session is required'),
    amount_paid: z.string().min(1, 'Amount Paid is required'),
    amount_outstanding: z.string().min(1, 'Amount Outstanding is required'),
    payment_method: z.string().min(1, 'Payment Method is required'),
    payment_type: z.string().min(1, 'Payment Type is required'),
    bank_name: z.string().optional(),
    // due_date: z.string().min(1, 'Due date is required'),
    // fee: z.array(feeItemSchema).min(1, 'At least one fee item is required'),
}).refine((data) => {
    // Bank name is required only if payment method is not Physical Cash
    if (data.payment_method !== 'Physical Cash') {
        return data.bank_name && data.bank_name.trim().length > 0;
    }
    return true;
}, {
    message: 'Bank Name is required for non-cash payments',
    path: ['bank_name'],
});

// export type FeeItem = z.infer<typeof feeItemSchema>
export type RegisterInvoiceFormData = z.infer<typeof registerInvoiceSchema>
