import { OptionType } from '@/@types/common'

export type PreschoolList = {
    id: string
    name: string
    campus: string
    new_id: number
}

export const filterOptions: OptionType[] = [
    { value: 'name', label: 'name' },
    { value: 'campus', label: 'Campus' },
]
