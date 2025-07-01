import { OptionType } from '@/@types/common'

export type ClassList = {
    id: string
    class_name: string
    campus: string
    sub_class?: string[]
    new_id: number
}

export const filterOptions: OptionType[] = [
    { value: 'class_name', label: 'Class Name' },
    { value: 'campus', label: 'Campus' },
]
