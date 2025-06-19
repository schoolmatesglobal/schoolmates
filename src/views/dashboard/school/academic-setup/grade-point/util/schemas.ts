import { z } from 'zod'

export const gradePointValidationSchema = z
    .object({
        min_mark: z
            .string()
            .min(1, { message: 'Please enter min mark' })
            .refine(
                (val) =>
                    !Number.isNaN(Number(val)) &&
                    Number(val) >= 0 &&
                    Number(val) <= 5,
                { message: 'Value must be within 0-5' },
            ),
        max_mark: z
            .string()
            .min(1, { message: 'Please enter max mark' })
            .refine(
                (val) =>
                    !Number.isNaN(Number(val)) &&
                    Number(val) >= 0 &&
                    Number(val) <= 5,
                { message: 'Value must be within 0-5' },
            ),
        remark: z.string().min(1, { message: 'Please enter remark' }),
    })
    .refine(
        (data) => {
            const from = Number(data.min_mark)
            const to = Number(data.max_mark)
            return !isNaN(from) && !isNaN(to) && from < to
        },
        {
            message: 'Min Point must be less than Max Point',
            path: ['min_mark'],
        },
    )
    .refine(
        (data) => {
            const from = Number(data.min_mark)
            const to = Number(data.max_mark)
            return !isNaN(from) && !isNaN(to) && to > from
        },
        {
            message: 'Max Point must be greater than Min Point',
            path: ['max_mark'],
        },
    )

export type GradePointSchema = z.infer<typeof gradePointValidationSchema>
