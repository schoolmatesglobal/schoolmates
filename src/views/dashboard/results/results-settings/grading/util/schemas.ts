import { z } from 'zod'

export const gradingValidationSchema = z
    .object({
        score_from: z.string().min(1, { message: 'Please enter score from' }),

        score_to: z.string().min(1, { message: 'Please enter score to' }),
        grade: z.string().min(1, { message: 'Please enter grade' }),
        remark: z.string().min(1, { message: 'Please enter remark' }),
    })
    .refine(
        (data) => {
            const from = Number(data.score_from)
            const to = Number(data.score_to)
            return !isNaN(from) && !isNaN(to) && from < to
        },
        {
            message: 'Score From must be less than Score To',
            path: ['score_from'],
        },
    )
    .refine(
        (data) => {
            const from = Number(data.score_from)
            const to = Number(data.score_to)
            return !isNaN(from) && !isNaN(to) && to > from
        },
        {
            message: 'Score To must be greater than Score From',
            path: ['score_to'],
        },
    )

export type GradingSchema = z.infer<typeof gradingValidationSchema>
