import { OptionType } from '@/@types/common'

export type SubjectList = {
    id: string
    subject: string
    new_id: number
}

export const filterOptions: OptionType[] = [
    { value: 'subject', label: 'Subject' },
]
