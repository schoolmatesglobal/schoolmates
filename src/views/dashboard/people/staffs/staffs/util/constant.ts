import { OptionType } from '@/@types/common'

export type StaffList = {
    id: string
    staff_name?: string
    position?: string
    department: string
    email?: string
    phone?: string
    new_id: number
    firstname?: string
    surname?: string
    middlename?: string
    username?: string
    status?: string
    phoneno?: string
    address?: string
    role?: string
    class_assigned?: string
    image?: string
    designation_id?: string
    designation?: string
    pass_word?: string
    gender?: string
}

export const filterOptions: OptionType[] = [
    { value: 'firstname', label: 'First Name' },
    { value: 'lastname', label: 'Last Name' },
    { value: 'username', label: 'Username' },
    { value: 'email', label: 'Email' },
    { value: 'phoneno', label: 'Phone Number' },
    { value: 'department', label: 'Department' },
    { value: 'role', label: 'Role' },
    { value: 'class_assigned', label: 'Class' },
]
