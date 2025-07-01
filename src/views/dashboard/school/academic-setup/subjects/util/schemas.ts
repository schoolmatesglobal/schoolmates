import { z } from 'zod'

export const subjectValidationSchema = z.object({
    subject: z.string().min(1, { message: 'Please enter subject name' }),
})

export type SubjectSchema = z.infer<typeof subjectValidationSchema>
