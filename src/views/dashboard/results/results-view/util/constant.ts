export type ComputedSubject = {
    id: number
    subject: string
    score: string
    grade: string
}

export type ComputedActivity = {
    name: string | undefined
    value: string | undefined
}
export interface OptionType {
    value: string | undefined | null
    label: string | undefined | null
}

export interface abacusOptionState {
    name: OptionType | null
}

export interface OptionState {
    session: OptionType | null
    term: OptionType | null
    period: OptionType | null
    assessment: OptionType | null
}

export interface SubjectType {
    id: number
    name: string
    value: number
}

export interface Student {
    campus?: string
    campus_type?: string
    surname?: string
    firstname?: string
    middlename?: string
    admission_number?: string
    username?: string
    genotype?: string
    blood_group?: string
    gender?: 'male' | 'female'
    dob?: string // ISO date string (e.g., 'YYYY-MM-DD')
    age?: number
    nationality?: string
    state?: string
    session_admitted?: string
    class?: string
    class_sub_class?: string
    present_class?: string
    sub_class?: string
    image?: string
    home_address?: string
    phone_number?: string
    email_address?: string
    status?: 'active' | 'graduated'
    computed?: boolean
}

export const periodOptions: OptionType[] = [
    { value: 'First Half', label: 'First Half / Mid Term' },
    { value: 'Second Half', label: 'Second Half / End Term' },
]

export const assessOptions: OptionType[] = [
    { value: 'First Assessment', label: 'First Assessment' },
    { value: 'Second Assessment', label: 'Second Assessment' },
]
export const assessOptions2: OptionType[] = [
    { value: 'First Assessment', label: 'First Assessment' },
    { value: 'Second Assessment', label: 'Second Assessment' },
    { value: 'Third Assessment', label: 'Third Assessment' },
]
export const assessOptions3: OptionType[] = [
    { value: 'First Assessment', label: 'First Assessment' },
    { value: 'Second Assessment', label: 'Second Assessment' },
    { value: 'Third Assessment', label: 'Third Assessment' },
    { value: 'Fourth Assessment', label: 'Fourth Assessment' },
]

export const termOptions: OptionType[] = [
    { value: 'First Term', label: 'First Term' },
    { value: 'Second Term', label: 'Second Term' },
    { value: 'Third Term', label: 'Third Term' },
]
export const sessionOptions: OptionType[] = [
    { value: '2023/2024', label: '2023/2024' },
    { value: '2024/2025', label: '2024/2025' },
]

export type MaxScoreType = {
    maxScore: number | undefined
    exam: string | undefined
    has_two_assessment: number | undefined
}

export function findEmptyScoreSubjects(
    results: ComputedSubject[] | undefined,
): string | null {
    // Filter the array for objects with an empty score
    if (!results) return null
    const subjectsWithEmptyScore = results
        ?.filter((result) => result.score === '')
        .map((result) => result.subject) // Extract the subject names

    // Return a single subject or joined subjects, or null if none found
    if (subjectsWithEmptyScore?.length === 1) {
        return subjectsWithEmptyScore[0] // Only one subject, return it
    } else if (subjectsWithEmptyScore.length > 1) {
        return subjectsWithEmptyScore.join(', ') // Multiple subjects, join with spaces
    } else {
        return null // No subjects with empty scores
    }
}
export function findEmptyActivities(
    activities: ComputedActivity[] | undefined,
): boolean {
    // Filter the array for objects with an empty score
    const activitiesWithEmptyActivity = activities?.filter(
        (activity) => activity.value === '1',
    )

    if (!activities?.length) return true

    if (!activitiesWithEmptyActivity?.length) return true

    return false
}

export const abacusOptions: OptionType[] = [
    { value: 'Need Improvement', label: 'Need Improvement' },
    { value: 'Fair', label: 'Fair' },
    { value: 'Good', label: 'Good' },
    { value: 'Excellent', label: 'Excellent' },
]
