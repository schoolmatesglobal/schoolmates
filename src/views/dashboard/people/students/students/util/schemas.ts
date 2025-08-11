import { z } from 'zod'

// Nigerian phone number regex pattern
const nigerianPhoneRegex = /^(\+234|234|0)?[789][01]\d{8}$/

const baseStudentSchema = z.object({
    firstname: z.string().min(1, { message: 'Please enter first name' }),
    surname: z.string().min(1, { message: 'Please enter surname' }),
    middlename: z.string().min(1, { message: 'Please enter middle name' }),
    username: z.string().min(1, { message: 'Please enter username' }),
    email: z.string().email({ message: 'Please enter a valid email' }),
    phoneno: z.string().regex(nigerianPhoneRegex, { message: 'Please enter a valid phone number' }).optional().or(z.literal('')),
    address: z.string().optional(),
    class_assigned: z.string().min(1, { message: 'Please select class' }),
    campus: z.string().min(1, { message: 'Please select campus' }),
    student_id: z.string().min(1, { message: 'Please enter student ID' }),
    date_of_birth: z.string().min(1, { message: 'Please select date of birth' }),
    gender: z.string().min(1, { message: 'Please select gender' }),
    guardian_name: z.string().min(1, { message: 'Please enter guardian name' }),
    guardian_phone: z.string().regex(nigerianPhoneRegex, { message: 'Please enter a valid guardian phone number' }),
    guardian_email: z.string().email({ message: 'Please enter a valid guardian email' }).optional().or(z.literal('')),
    image: z.string().optional(),
})

export const createStudentValidationSchema = () => {
    return baseStudentSchema
}

export const studentValidationSchema = baseStudentSchema

export type StudentSchema = z.infer<typeof studentValidationSchema>