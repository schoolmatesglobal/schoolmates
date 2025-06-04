import { z } from 'zod'

export const resumptionValidationSchema = z.object({
    closing_date: z.string().min(1, { message: 'Please enter closing date' }),
    resumption_date: z
        .string()
        .min(1, { message: 'Please enter resumption date' }),
})

export type ResumptionSchema = z.infer<typeof resumptionValidationSchema>
