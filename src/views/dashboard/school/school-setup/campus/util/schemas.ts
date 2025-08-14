import { z } from 'zod'

export const campusValidationSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    phoneno: z.string().min(1, 'Phone number is required'),
    address: z.string().min(1, 'Address is required'),
    state: z.string().min(1, 'State is required'),
    image: z.string().optional(),
    campus_type: z.string().optional(),
    is_preschool: z.string().min(1, 'Is Preschool selection is required'),
})

export type CampusSchema = z.infer<typeof campusValidationSchema>
