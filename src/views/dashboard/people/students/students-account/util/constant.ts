import { OptionType } from '@/@types/common'

export type StudentList = {
    id: string
    student_name: string
    firstname?: string
    surname?: string
    middlename?: string
    admission_number?: string
    username?: string
    status?: string
    phone_number?: string
    email_address?: string
    present_class?: string
    class?: string
    gender?: string
    image?: string
    new_id: number
    campus?: string
    campus_type?: string
    genotype?: string
    blood_group?: string
    dob?: string
    age?: number
    nationality?: string
    state?: string
    session_admitted?: string
    class_sub_class?: string
    sub_class?: string
    home_address?: string
    inv_due_date?: string
    // eslint-disable-next-line
    inv_fee?: any[]
    inv_invoice_no?: string
    inv_id?: string
}

export const filterOptions: OptionType[] = [
    { value: 'firstname', label: 'First Name' },
    { value: 'surname', label: 'Last Name' },
    { value: 'admission_number', label: 'Admission Number' },
    { value: 'username', label: 'Username' },
    { value: 'email_address', label: 'Email' },
    { value: 'phone_number', label: 'Phone Number' },
    { value: 'present_class', label: 'Present Class' },
    { value: 'gender', label: 'Gender' },
]
