import { z } from 'zod'

export const preschoolValidationSchema = z.object({
    name: z
        .string()
        .min(1, { message: 'Please enter preschool name' }),
    campus: z.string().min(1, { message: 'Please enter campus' }),
})

export type PreschoolSchema = z.infer<typeof preschoolValidationSchema>
