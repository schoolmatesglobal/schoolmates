export type GradeList = {
    grade: string
    score_from: string
    score_to: string
    remark: string
    new_id: number
    id: string
}

export interface OptionType {
    value: string | undefined | null
    label: string | undefined | null
}

export const filterOptions: OptionType[] = [
    { value: 'remark', label: 'Remark' },
    { value: 'grade', label: 'Grade' },
    { value: 'score_from', label: 'Grade Min' },
    { value: 'score_to', label: 'Grade Max' },
]

type SortOrder = 'asc' | 'desc'
type SortType = 'number' | 'string'

export const sortArray = <T, K extends keyof T>(
    data: T[],
    key: K,
    order: SortOrder = 'asc',
    sortType: SortType = 'string', // Default is string sorting
): T[] => {
    return [...data].sort((a, b) => {
        let valueA = a[key] as unknown
        let valueB = b[key] as unknown

        if (sortType === 'number') {
            // Convert numeric strings to numbers before sorting
            valueA =
                typeof valueA === 'string' && !isNaN(Number(valueA))
                    ? Number(valueA)
                    : valueA
            valueB =
                typeof valueB === 'string' && !isNaN(Number(valueB))
                    ? Number(valueB)
                    : valueB

            if (typeof valueA === 'number' && typeof valueB === 'number') {
                return order === 'asc' ? valueA - valueB : valueB - valueA
            }
        } else {
            // String sorting (default behavior)
            if (typeof valueA === 'string' && typeof valueB === 'string') {
                return order === 'asc'
                    ? valueA.localeCompare(valueB, undefined, { numeric: true })
                    : valueB.localeCompare(valueA, undefined, { numeric: true })
            }
        }

        return 0 // If types are mixed, no sorting happens
    })
}
