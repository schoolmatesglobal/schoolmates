import { OptionType } from "@/@types/common"

export type ECList = {
    name: string
    new_id: number
    id: string
}



export const filterOptions: OptionType[] = [
    { value: 'name', label: 'Name' },
    { value: 'id', label: 'Id' },
]
