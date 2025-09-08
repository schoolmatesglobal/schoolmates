import { OptionType } from '@/@types/common'

// export type BankList = GetBankListD
export type BankList = {
    new_id: number
    id: string
    bank_name: string
    account_name: string
    account_number: string
    opening_balance: string
    account_purpose: string
}

// export const filterOptions = [
//     {
//         label: 'Bank Name',
//         value: 'bank_name',
//     },
//     {
//         label: 'Account Name',
//         value: 'account_name',
//     },
//     {
//         label: 'Account Number',
//         value: 'account_number',
//     },
// ]
export const filterOptions: OptionType[] = [
    { value: 'bank_name', label: 'Bank Name' },
    { value: 'account_name', label: 'Account Name' },
]

export function formatCurrency(value) {
    // Convert the number to a string and use a regular expression to add commas as thousand separators
    return `₦${value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}
