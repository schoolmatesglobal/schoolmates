import { z } from 'zod'

export const classValidationSchema = z.object({
    class_name: z.string().min(1, { message: 'Please enter class name' }),
    campus: z.string().min(1, { message: 'Please enter campus' }),
    sub_class: z.array(z.string()).optional(),
})

export type ClassSchema = z.infer<typeof classValidationSchema>
