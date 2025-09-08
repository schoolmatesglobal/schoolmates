import { z } from 'zod'

export const bankValidationSchema = z.object({
    bank_name: z.string().min(1, 'Bank name is required'),
    account_name: z.string().min(1, 'Account name is required'),
    opening_balance: z.string().min(1, 'Opening balance is required'),
    account_number: z.string()
        .min(1, 'Account number is required')
        .regex(/^\d{10}$/, 'Account number must be exactly 10 digits'),
    account_purpose: z.string().min(1, 'Account purpose is required'),
})

export type BankSchema = z.infer<typeof bankValidationSchema>