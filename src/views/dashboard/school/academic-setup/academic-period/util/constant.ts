import { OptionType } from '@/@types/common'

export interface OptionState {
    session: OptionType | null
    term: OptionType | null
    period: OptionType | null
    assessment: OptionType | null
}

export const sessionOptions: OptionType[] = [
    { value: '2022/2023', label: '2022/2023' },
    { value: '2023/2024', label: '2023/2024' },
    { value: '2024/2025', label: '2024/2025' },
    // { value: '2029/2030', label: '2029/2030' },
]

export const termOptions: OptionType[] = [
    { value: 'First Term', label: 'First Term' },
    { value: 'Second Term', label: 'Second Term' },
    { value: 'Third Term', label: 'Third Term' },
]

export const periodOptions: OptionType[] = [
    { value: 'First Half', label: 'First Half / Mid Term' },
    { value: 'Second Half', label: 'Second Half / End Term' },
]
