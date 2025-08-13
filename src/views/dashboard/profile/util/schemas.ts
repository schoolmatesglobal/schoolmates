import { z } from 'zod'

export const profileValidationSchema = z.object({
    id: z.string().min(1, 'ID is required'),
    department: z.string().optional(),
    surname: z.string().min(1, 'Surname is required'),
    firstname: z.string().min(1, 'First name is required'),
    middlename: z.string().optional(),
    username: z.string().min(1, 'Username is required'),
    email: z.string().email('Invalid email format'),
    phoneno: z.string().optional(),
    address: z.string().optional(),
    image: z.string().optional(),
    signature: z.string().optional(),
})

export type ProfileSchema = z.infer<typeof profileValidationSchema>