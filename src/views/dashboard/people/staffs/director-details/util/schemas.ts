import { z } from 'zod'

export const directorDetailsValidationSchema = z.object({
    title: z.string().min(1, { message: 'Please enter title' }),
    full_name: z.string().min(1, { message: 'Please enter full name' }),
})

export type DirectorDetailsSchema = z.infer<typeof directorDetailsValidationSchema>