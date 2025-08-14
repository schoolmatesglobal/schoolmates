import { OptionType } from '@/@types/common'

export type CommentList = {
    id: string
    hos_fullname: string
    hos_comment: string
    signature: string
    new_id: number
}

export const filterOptions: OptionType[] = [
    { value: 'hos_fullname', label: 'Principal Name' },
    { value: 'hos_comment', label: 'Comment' },
]
