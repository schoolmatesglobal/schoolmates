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

export type Result = {
    id: string
    name: string
    ca: string
    exam: string
    total: string
    classAverage: string
    grade: string
    subjectPosition: string
    Remark: string
}

export type Rating = {
    grade: string
    range: string
    remark: string
}

export type GradingPoints = {
    range: string
    remark: string
    points: string
    key: string
}

export const results: Result[] = [
    {
        id: '1',
        name: 'Basic Technology',
        ca: '36',
        exam: '45',
        total: '81',
        classAverage: '64',
        grade: 'A',
        subjectPosition: '1st',
        Remark: 'Excellent',
    },
    {
        id: '2',
        name: 'Business Studies',
        ca: '21',
        exam: '43',
        total: '64',
        classAverage: '57',
        grade: 'C+',
        subjectPosition: '3rd',
        Remark: 'Credit',
    },
    {
        id: '3',
        name: 'Christian Religious Studies',
        ca: '31',
        exam: '33',
        total: '64',
        classAverage: '57',
        grade: 'C+',
        subjectPosition: '3rd',
        Remark: 'Credit',
    },
    {
        id: '4',
        name: 'Creative and Cultural Arts',
        ca: '23',
        exam: '34',
        total: '57',
        classAverage: '58',
        grade: 'C',
        subjectPosition: '4th',
        Remark: 'Credit',
    },
    {
        id: '5',
        name: 'English Language',
        ca: '40',
        exam: '50',
        total: '90',
        classAverage: '72',
        grade: 'A+',
        subjectPosition: '1st',
        Remark: 'Outstanding',
    },
    {
        id: '6',
        name: 'Mathematics',
        ca: '38',
        exam: '47',
        total: '85',
        classAverage: '70',
        grade: 'A',
        subjectPosition: '2nd',
        Remark: 'Excellent',
    },
    {
        id: '7',
        name: 'Agricultural Science',
        ca: '30',
        exam: '35',
        total: '65',
        classAverage: '60',
        grade: 'C+',
        subjectPosition: '3rd',
        Remark: 'Credit',
    },
    {
        id: '8',
        name: 'Computer Science',
        ca: '35',
        exam: '40',
        total: '75',
        classAverage: '68',
        grade: 'B+',
        subjectPosition: '2nd',
        Remark: 'Very Good',
    },
    {
        id: '9',
        name: 'Civic Education',
        ca: '28',
        exam: '30',
        total: '58',
        classAverage: '55',
        grade: 'C',
        subjectPosition: '5th',
        Remark: 'Credit',
    },
    {
        id: '10',
        name: 'Home Economics',
        ca: '20',
        exam: '32',
        total: '52',
        classAverage: '50',
        grade: 'C',
        subjectPosition: '6th',
        Remark: 'Credit',
    },
    {
        id: '11',
        name: 'Physical and Health Education',
        ca: '29',
        exam: '31',
        total: '60',
        classAverage: '59',
        grade: 'C+',
        subjectPosition: '4th',
        Remark: 'Credit',
    },
    {
        id: '12',
        name: 'Social Studies',
        ca: '26',
        exam: '37',
        total: '63',
        classAverage: '56',
        grade: 'C+',
        subjectPosition: '3rd',
        Remark: 'Credit',
    },
    {
        id: '13',
        name: 'French',
        ca: '22',
        exam: '26',
        total: '48',
        classAverage: '49',
        grade: 'D',
        subjectPosition: '7th',
        Remark: 'Pass',
    },
    {
        id: '14',
        name: 'History',
        ca: '33',
        exam: '42',
        total: '75',
        classAverage: '67',
        grade: 'B+',
        subjectPosition: '2nd',
        Remark: 'Very Good',
    },
]

export const ratings: Rating[] = [
    {
        grade: 'A',
        range: '90 - 94%',
        remark: 'Excellent',
    },
    {
        grade: 'B',
        range: '80 - 89',
        remark: 'very Good',
    },
    {
        grade: 'C',
        range: '65 - 79%',
        remark: 'Good',
    },
    {
        grade: 'D',
        range: '50 - 59%',
        remark: 'Pass',
    },
    {
        grade: 'E',
        range: '40 - 49%',
        remark: 'Unsatisfactory',
    },
    {
        grade: 'F',
        range: '0 - 39%',
        remark: 'Ungraded',
    },
]

export const gradingPoints: GradingPoints[] = [
    {
        range: '90 - 100',
        remark: 'Outstanding',
        points: '5.00',
        key: '4.46 - 5.00',
    },
    {
        range: '80 - 89',
        remark: 'Excellent',
        points: '4.45',
        key: '3.46 - 4.45',
    },
    {
        range: '70 - 79',
        remark: 'Very Good',
        points: '3.45',
        key: '2.46 - 3.45',
    },
    {
        range: '60 - 69',
        remark: 'Good',
        points: '2.45',
        key: '1.46 - 2.45',
    },
    {
        range: '50 - 59',
        remark: 'Satisfactory',
        points: '1.45',
        key: '0.46 - 1.45',
    },
    {
        range: '0 - 49',
        remark: 'Fail',
        points: '0.45',
        key: '0.00 - 0.45',
    },
]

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
