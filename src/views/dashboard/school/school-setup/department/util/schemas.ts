import { z } from 'zod'

export const departmentValidationSchema = z.object({
    department_id: z.string().min(1, 'Department ID is required'),
    department_name: z.string().min(1, 'Department Name is required'),
})

export type DepartmentSchema = z.infer<typeof departmentValidationSchema>
