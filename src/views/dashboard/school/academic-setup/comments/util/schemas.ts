import { z } from 'zod'

export const commentValidationSchema = z.object({
    hos_comment: z.string().min(1, 'Comment is required'),
})

export type CommentSchema = z.infer<typeof commentValidationSchema>
