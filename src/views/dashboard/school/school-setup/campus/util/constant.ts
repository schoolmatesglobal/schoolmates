export interface CampusList {
    id: string
    new_id: number
    name: string
    email: string
    image: string
    phoneno: string
    address: string
    state: string
    campus_type: string
    is_preschool: string
    status: string
}

export const filterOptions = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'state', label: 'State' },
    { value: 'campus_type', label: 'Campus Type' },
]
