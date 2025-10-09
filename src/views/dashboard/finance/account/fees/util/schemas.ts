import { z } from 'zod'

export const feeValidationSchema = z.object({
    feetype: z.string().min(1, 'Fee type is required'),
    amount: z.string()
        .min(1, 'Amount is required')
        .refine(
            (val) => {
                const numVal = Number(val);
                return !isNaN(numVal) && numVal >= 0;
            },
            { message: 'Amount must be a positive number' }
        ),
    term: z.string().min(1, 'Term is required'),
    // fee_status: z.string().min(1, 'Fee status is required'),
    // category: z.string().min(1, 'Category is required'),
})

export type FeeSchema = z.infer<typeof feeValidationSchema>