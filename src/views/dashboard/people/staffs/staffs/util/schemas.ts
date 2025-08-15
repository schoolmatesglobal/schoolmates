import { z } from 'zod'

// Nigerian phone number regex pattern
const nigerianPhoneRegex = /^(\+234|234|0)?[789][01]\d{8}$/

const baseStaffSchema = z.object({
    designation_id: z.string().min(1, { message: 'Please select role' }),
    teacher_type: z.string().optional(),
    department: z.string().min(1, { message: 'Please select department' }),
    surname: z.string().min(1, { message: 'Please enter surname' }),
    firstname: z.string().min(1, { message: 'Please enter first name' }),
    middlename: z.string().min(1, { message: 'Please enter middle name' }),
    username: z.string().min(1, { message: 'Please enter username' }),
    email: z.string().email({ message: 'Please enter a valid email' }),
    phoneno: z.string().regex(nigerianPhoneRegex, { message: 'Please enter a valid phone number' }).optional().or(z.literal('')),
    address: z.string().optional(),
    gender: z.string().min(1, 'Gender is required'),
    campus: z.string().min(1, { message: 'Please select campus' }),
    class_assigned: z.string().optional(),
    signature: z.string().optional(),
    image: z.string().optional(),
    session_admitted: z.string().optional(),
    nationality: z.string().optional(),
    state: z.string().optional(),
    genotype: z.string().optional(),
    blood_group: z.string().optional(),
})

export const createStaffValidationSchema = (isTeacherRole: boolean) => {
    if (isTeacherRole) {
        return baseStaffSchema.extend({
            teacher_type: z.string().min(1, { message: 'Please select teacher type' }),
            class_assigned: z.string().min(1, { message: 'Please select class assigned' }),
        })
    }
    return baseStaffSchema
}

export const staffValidationSchema = baseStaffSchema

export type StaffSchema = z.infer<typeof staffValidationSchema>