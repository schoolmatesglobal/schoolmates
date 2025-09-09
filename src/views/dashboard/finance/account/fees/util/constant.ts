import { OptionType } from '@/@types/common'

export type FeeList = {
    new_id: number
    id: string
    campus: string
    feetype: string
    amount: string
    term: string
    fee_status: string
    category: string
}

export const filterOptions: OptionType[] = [
    { value: 'feetype', label: 'Fee Type' },
    { value: 'campus', label: 'Campus' },
    { value: 'term', label: 'Term' },
    { value: 'category', label: 'Category' },
]

export function formatCurrency(value: string | number) {
    // Convert the number to a string and use a regular expression to add commas as thousand separators
    return `₦${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

export const feeStatusOptions: OptionType[] = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
]

export const feeCategoryOptions: OptionType[] = [
    { value: 'tuition', label: 'Tuition' },
    { value: 'development', label: 'Development' },
    { value: 'examination', label: 'Examination' },
    { value: 'library', label: 'Library' },
    { value: 'sports', label: 'Sports' },
    { value: 'transport', label: 'Transport' },
    { value: 'uniform', label: 'Uniform' },
    { value: 'feeding', label: 'Feeding' },
    { value: 'other', label: 'Other' },
]