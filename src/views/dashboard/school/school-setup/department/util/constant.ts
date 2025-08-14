export interface DepartmentList {
    id: string
    new_id: number
    department_id: string
    department_name: string
}

export const filterOptions = [
    { value: 'department_id', label: 'Department ID' },
    { value: 'department_name', label: 'Department Name' },
]
