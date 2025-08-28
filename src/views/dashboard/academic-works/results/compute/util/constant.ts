import { OptionType } from '@/@types/common'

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
    { value: '2022/2023', label: '2022/2023' },
    { value: '2023/2024', label: '2023/2024' },
    { value: '2024/2025', label: '2024/2025' },
    // { value: '2029/2030', label: '2029/2030' },
]

export const preSchoolComputeOptions: OptionType[] = [
    { value: 'Needs Improvement', label: 'Needs Improvement' },
    { value: 'Fair', label: 'Fair' },
    { value: 'Good', label: 'Good' },
    { value: 'Excellent', label: 'Excellent' },
    { value: '', label: 'Clear Selection ❌' },
]

export const students: Student[] = [
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Echenge',
        firstname: 'Bernard',
        middlename: 'Agwu',
        admission_number: '00001',
        username: '00001',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2014-11-11',
        age: 10,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'john.figwe01@gmail.com',
        status: 'graduated',
        computed: true,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Kon',
        firstname: 'Lee',
        middlename: 'Fee',
        admission_number: 'LOY/112024/00005',
        username: 'LOY/112024/00005',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2024-11-15',
        age: 0,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2020/2021',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'leefee@gm.po',
        status: 'active',
        computed: false,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Onu',
        firstname: 'Amara',
        middlename: 'Jane',
        admission_number: 'LOY/112024/00003',
        username: 'LOY/112024/00003',
        genotype: '',
        blood_group: 'A+',
        gender: 'female',
        dob: '2007-02-14',
        age: 17,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 2',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'amara@gmail.com',
        status: 'active',
        computed: false,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Echenge',
        firstname: 'Bernard',
        middlename: 'Agwu',
        admission_number: '000021',
        username: '00001',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2014-11-11',
        age: 10,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'john.figwe01@gmail.com',
        status: 'graduated',
        computed: true,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Kon',
        firstname: 'Lee',
        middlename: 'Fee',
        admission_number: 'LOY/112024/00022',
        username: 'LOY/112024/00005',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2024-11-15',
        age: 0,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2020/2021',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'leefee@gm.po',
        status: 'active',
        computed: true,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Onu',
        firstname: 'Amara',
        middlename: 'Jane',
        admission_number: 'LOY/112024/00023',
        username: 'LOY/112024/00003',
        genotype: '',
        blood_group: 'A+',
        gender: 'female',
        dob: '2007-02-14',
        age: 17,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 2',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'amara@gmail.com',
        status: 'active',
        computed: false,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Echenge',
        firstname: 'Bernard',
        middlename: 'Agwu',
        admission_number: '000024',
        username: '00001',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2014-11-11',
        age: 10,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'john.figwe01@gmail.com',
        status: 'graduated',
        computed: false,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Kon',
        firstname: 'Lee',
        middlename: 'Fee',
        admission_number: 'LOY/112024/00025',
        username: 'LOY/112024/00005',
        genotype: '',
        blood_group: 'A+',
        gender: 'male',
        dob: '2024-11-15',
        age: 0,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2020/2021',
        class: 'JSS 1',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'leefee@gm.po',
        status: 'active',
        computed: false,
    },
    {
        campus: 'SCHOOLMATE COLLEGE',
        campus_type: 'College',
        surname: 'Onu',
        firstname: 'Amara',
        middlename: 'Jane',
        admission_number: 'LOY/112024/00026',
        username: 'LOY/112024/00003',
        genotype: '',
        blood_group: 'A+',
        gender: 'female',
        dob: '2007-02-14',
        age: 17,
        nationality: 'Nigeria',
        state: '',
        session_admitted: '2023/2024',
        class: 'JSS 2',
        class_sub_class: '',
        present_class: 'JSS 1',
        sub_class: '',
        image: '',
        home_address: '',
        phone_number: '',
        email_address: 'amara@gmail.com',
        status: 'active',
        computed: false,
    },
]

export const subjects: SubjectType[] = [
    {
        id: 1,
        name: 'Mathematics',
        value: 0,
    },
    {
        id: 2,
        name: 'French',
        value: 0,
    },
    {
        id: 3,
        name: 'Biology',
        value: 0,
    },
    {
        id: 4,
        name: 'Physics',
        value: 0,
    },
    {
        id: 5,
        name: 'Further Mathematics',
        value: 0,
    },
    {
        id: 6,
        name: 'Chemistry',
        value: 0,
    },
    {
        id: 7,
        name: 'English Language',
        value: 0,
    },
    {
        id: 8,
        name: 'Geography',
        value: 0,
    },
    {
        id: 9,
        name: 'History',
        value: 0,
    },
    {
        id: 10,
        name: 'Civic Education',
        value: 0,
    },
    {
        id: 11,
        name: 'Agriculture',
        value: 0,
    },
    {
        id: 12,
        name: 'Computer Science',
        value: 0,
    },
    {
        id: 13,
        name: 'Economics',
        value: 0,
    },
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

export const reportOptions: OptionType[] = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
    { value: '5', label: '5' },
]
