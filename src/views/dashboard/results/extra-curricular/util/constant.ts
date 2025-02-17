export type ECList = {
    name: string
    new_id: number
    id: string
}

export interface OptionType {
    value: string | undefined | null
    label: string | undefined | null
}

export const filterOptions: OptionType[] = [
    { value: 'name', label: 'Name' },
    { value: 'id', label: 'Id' },
]
