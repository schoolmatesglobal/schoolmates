import { OptionType } from '@/@types/common'

export type AssignSubjectList = {
    id: string
    subject: string
    class_name: string
    new_id: number
}

export const filterOptions: OptionType[] = [
    { value: 'subject', label: 'Subject' },
    { value: 'class_name', label: 'Class Name' },
]
