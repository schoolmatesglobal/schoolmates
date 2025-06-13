export function toSentenceCase(str: string | undefined): string {
    if (!str || typeof str !== 'string') {
        return ''
    }

    // Trim any leading or trailing whitespace
    str = str.trim()

    // Split the string into words, capitalize each, and join them back together
    return str
        .split(' ')
        .map(
            (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase(),
        )
        .join(' ')
}

export function calculateAgeWithMonths(dateOfBirth: string): string {
    const dob = new Date(dateOfBirth)
    const currentDate = new Date()

    if (isNaN(dob.getTime())) {
        return 'Invalid date of birth'
    }

    let years = currentDate.getFullYear() - dob.getFullYear()
    let months = currentDate.getMonth() - dob.getMonth()
    const days = currentDate.getDate() - dob.getDate()

    if (months < 0 || (months === 0 && days < 0)) {
        years--
        months += 12
    }

    const yearLabel = years === 1 ? 'year' : 'years'
    return `${years} ${yearLabel} ${months} month(s)`
}

export const uniqueArray = <T>(
    array: T[],
    value: keyof T,
    value2?: keyof T,
): T[] => {
    if (value2) {
        return (
            array.filter(
                (item, index, self) =>
                    index ===
                    self.findIndex(
                        (t) =>
                            String(t[value]).toLowerCase() ===
                                String(item[value]).toLowerCase() &&
                            String(t[value2]).toLowerCase() ===
                                String(item[value2]).toLowerCase(),
                    ),
            ) ?? []
        )
    } else {
        return (
            array.filter(
                (item, index, self) =>
                    index ===
                    self.findIndex(
                        (t) =>
                            String(t[value]).toLowerCase() ===
                            String(item[value]).toLowerCase(),
                    ),
            ) ?? []
        )
    }
}

export const truncateTexts = (text: string, count: number) => {
    return text?.length > count ? text.slice(0, count) + '...' : text
}

export const checkIsPreschool = (isPreschool: string | boolean) => {
    if (typeof isPreschool === 'boolean') {
        return isPreschool
    } else if (isPreschool.toLowerCase() === 'true') {
        return true
    } else if (isPreschool.toLowerCase() === 'false') {
        return false
    }
}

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

type Result = {
    subject: string
    total_score: number
}

type Student = {
    results: Result[]
}

export function fillMissingSubjects(
    studentsData: Student[],
    subjectRef: string[],
): void {
    studentsData.forEach((student) => {
        const studentSubjects = student.results.map((result) =>
            result?.subject?.toUpperCase(),
        )

        subjectRef.forEach((subject) => {
            if (!studentSubjects.includes(subject?.toUpperCase())) {
                student.results.push({
                    subject,
                    total_score: 0,
                })
            }
        })
    })
}

export type StudentD = {
    sn: number
    student_fullname: string
    student_id: number
    results: {
        subject: string
        total_score: number
    }[]
}

export const lettersCount = (text: string) => {
    return text?.replace(/[^a-zA-Z]/g, '')?.length
}

export const trimText = (
    text: string,
    number: number,
    dots: string = '...',
) => {
    if (text && number) {
        const cond = lettersCount(text) > number

        if (cond) {
            return text?.slice(0, number) + dots
        } else {
            return text
        }
    }
}
