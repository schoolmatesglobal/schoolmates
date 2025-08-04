import { OptionType } from '@/@types/common'
import { GetScoreGradingD } from '@/services/api-types'
import { toSentenceCase } from '@/utils/logics'

export type ComputedSubject = {
    id: number
    subject: string
    score: string
    grade: string
    subject_average: number | string
    subject_position: number | string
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
    class: OptionType | null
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

export type KeyRating = {
    id: string
    name: string
    grade: string
    value: string
}

export type Psychomotor = {
    id: string
    name: string
    value: string
}
export type Activties = {
    id: string
    name: string
    value: boolean
}

export type ScoreEntry = {
    id: number
    subject: string
    score: string
    grade: string
}

export type MergedEntry = {
    id: number
    subject: string
    assessment1: number
    exam: number
    total: number
    remark: string
    [key: string]: number | string
}
export type MergedEntry2 = {
    id: number
    subject: string
    assessment1: number
    assessment2: number
    exam: number
    total: number
    remark: string
    [key: string]: number | string
}
export type MergedEntry3 = {
    id: number
    subject: string
    assessment1: number
    assessment2: number
    assessment3: number
    exam: number
    total: number
    remark: string
    [key: string]: number | string
}

export const preSubjectScores = [
    {
        id: '1',
        name: 'Needs Improvement',
    },
    {
        id: '2',
        name: 'Fair',
    },
    {
        id: '3',
        name: 'Good',
    },
    {
        id: '4',
        name: 'Excellent',
    },
]

export function ensureMultipleOfSix(arr?: ComputedActivity[]) {
    const extraItem = { name: 'extra', value: '0' }

    if (!arr || arr.length === 0) {
        return Array.from({ length: 6 }, () => ({ ...extraItem }))
    }

    const remainder = arr.length % 6
    if (remainder !== 0) {
        const itemsToAdd = 6 - remainder
        for (let i = 0; i < itemsToAdd; i++) {
            arr.push({ ...extraItem })
        }
    }

    return arr
}

export function ensureEvenGrade(arr?: GetScoreGradingD[]) {
    const extraItem = {
        score_from: 'extra',
        score_to: 'extra',
        grade: 'extra',
        remark: 'extra',
        new_id: 99,
        id: 'extra',
    }

    if (!arr || arr.length === 0) {
        return Array.from({ length: 4 }, () => ({ ...extraItem }))
    }

    const remainder = arr.length % 4
    if (remainder !== 0) {
        const itemsToAdd = 4 - remainder
        for (let i = 0; i < itemsToAdd; i++) {
            arr.push({ ...extraItem })
        }
    }

    return arr
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function ensureEvenGrade2(arr?: any[]) {
    const extraItem = {
        campus: 'extra',
        grade_point: 'extra',
        id: 'extra',
        key_range: 'extra',
        max_mark: 'extra',
        min_mark: 'extra',
        new_id: 99,
        remark: 'extra',
        sch_id: 'extra',
    }

    if (!arr || arr.length === 0) {
        return Array.from({ length: 4 }, () => ({ ...extraItem }))
    }

    const remainder = arr.length % 4
    if (remainder !== 0) {
        const itemsToAdd = 4 - remainder
        for (let i = 0; i < itemsToAdd; i++) {
            arr.push({ ...extraItem })
        }
    }

    return arr
}
export function ensureMonitoring(arr?: { name: string; score: string }[]) {
    const extraItem = {
        name: 'extra',
        score: 'extra',
    }

    if (!arr || arr.length === 0) {
        return Array.from({ length: 5 }, () => ({ ...extraItem }))
    }

    const remainder = arr.length % 5
    if (remainder !== 0) {
        const itemsToAdd = 5 - remainder
        for (let i = 0; i < itemsToAdd; i++) {
            arr.push({ ...extraItem })
        }
    }

    return arr
}

export type ScoreRemark = {
    score_from: string
    score_to: string
    grade: string
    remark: string
    new_id: number
    id: string
}

export const getScoreRemark = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    grading: any[] | undefined,
    score: string | number | undefined,
): ScoreRemark => {
    const scoreNumber = Number(score)

    const result = grading?.find(
        ({ score_from, score_to }) =>
            scoreNumber >= Number(score_from) &&
            scoreNumber <= Number(score_to),
    )

    return result || { grade: 'N/A', remark: 'Out of range', id: null }
}

export function getRemark(total: number): string {
    if (total >= 90) return 'Outstanding'
    if (total >= 80) return 'Excellent'
    if (total >= 70) return 'Very Good'
    if (total >= 60) return 'Good'
    if (total >= 50) return 'Satisfactory'
    return 'Fail'
}

export function mergedArrays(
    type: 'first' | 'second',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    subject: any[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    test: any[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    exam?: any[] | undefined,
) {
    if (type === 'first') {
        const mg: Partial<MergedEntry>[] | undefined =
            subject &&
            subject.map((subjectItem) => {
                const testItem =
                    test &&
                    test.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem ? parseInt(testItem.score, 10) : 0

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                }
            })
        return mg
    } else if (type === 'second') {
        const mg: MergedEntry[] | undefined =
            subject &&
            subject.map((subjectItem) => {
                const examItem =
                    exam &&
                    exam.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem =
                    test &&
                    test.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem ? parseInt(testItem.score, 10) : 0
                const examScore = examItem ? parseInt(examItem.score, 10) : 0
                const total = assessment1 + examScore
                const remark = total === 0 ? '---' : getRemark(total)

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                    exam: examScore,
                    total,
                    remark,
                }
            })
        return mg
    }
}

export function mergedArrays2(
    settings: number[] | undefined | string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    subject: any[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    exam: ComputedSubject[] | undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    test?: any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    assess1?: any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    assess2?: any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    assess3?: any[],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    assess4?: any[],

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
) {
    if (settings?.length === 2) {
        const mg =
            subject &&
            subject.map((subjectItem) => {
                const examItem =
                    exam &&
                    exam.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem =
                    test &&
                    test.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem ? parseInt(testItem.score, 10) : 0
                const examScore = examItem ? parseInt(examItem.score, 10) : 0
                const total = assessment1 + examScore
                const remark = total === 0 ? '---' : getRemark(total)

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                    exam: examScore,
                    total,
                    remark,
                    subject_average: examItem?.subject_average,
                    subject_position: examItem?.subject_position,
                }
            })
        return mg
    } else if (settings?.length === 3) {
        const mg =
            subject &&
            subject.map((subjectItem) => {
                const examItem =
                    exam &&
                    exam.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem1 =
                    assess1 &&
                    assess1.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem2 =
                    assess2 &&
                    assess2.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem1
                    ? parseInt(testItem1.score, 10)
                    : 0
                const assessment2 = testItem2
                    ? parseInt(testItem2.score, 10)
                    : 0
                const examScore = examItem ? parseInt(examItem.score, 10) : 0
                const total = assessment1 + assessment2 + examScore
                const remark = total === 0 ? '---' : getRemark(total)

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                    assessment2,
                    exam: examScore,
                    total,
                    remark,
                    subject_average: examItem?.subject_average,
                    subject_position: examItem?.subject_position,
                }
            })
        return mg
    } else if (settings?.length === 4) {
        const mg =
            subject &&
            subject.map((subjectItem) => {
                const examItem =
                    exam &&
                    exam.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem1 =
                    assess1 &&
                    assess1.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem2 =
                    assess2 &&
                    assess2.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem3 =
                    assess3 &&
                    assess3.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem1
                    ? parseInt(testItem1.score, 10)
                    : 0
                const assessment2 = testItem2
                    ? parseInt(testItem2.score, 10)
                    : 0
                const assessment3 = testItem3
                    ? parseInt(testItem3.score, 10)
                    : 0
                const examScore = examItem ? parseInt(examItem.score, 10) : 0
                const total =
                    assessment1 + assessment2 + assessment3 + examScore
                const remark = total === 0 ? '---' : getRemark(total)

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                    assessment2,
                    assessment3,
                    exam: examScore,
                    total,
                    remark,
                    subject_average: examItem?.subject_average,
                    subject_position: examItem?.subject_position,
                }
            })
        return mg
    } else if (settings?.length === 5) {
        const mg =
            subject &&
            subject.map((subjectItem) => {
                const examItem =
                    exam &&
                    exam.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem1 =
                    assess1 &&
                    assess1.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem2 =
                    assess2 &&
                    assess2.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem3 =
                    assess3 &&
                    assess3.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const testItem4 =
                    assess4 &&
                    assess4.find(
                        (t) =>
                            t.subject.toLowerCase() ===
                            subjectItem.subject.toLowerCase(),
                    )
                const assessment1 = testItem1
                    ? parseInt(testItem1.score, 10)
                    : 0
                const assessment2 = testItem2
                    ? parseInt(testItem2.score, 10)
                    : 0
                const assessment3 = testItem3
                    ? parseInt(testItem3.score, 10)
                    : 0
                const assessment4 = testItem4
                    ? parseInt(testItem4.score, 10)
                    : 0

                const examScore = examItem ? parseInt(examItem.score, 10) : 0
                const total =
                    assessment1 +
                    assessment2 +
                    assessment3 +
                    assessment4 +
                    examScore
                const remark = total === 0 ? '---' : getRemark(total)

                return {
                    id: subjectItem.id,
                    subject: subjectItem.subject,
                    assessment1,
                    assessment2,
                    assessment3,
                    assessment4,
                    exam: examScore,
                    total,
                    remark,
                    subject_average: examItem?.subject_average,
                    subject_position: examItem?.subject_position,
                }
            })
        return mg
    }
}

export const keyRating: KeyRating[] = [
    {
        id: '1',
        name: 'Maintains an Excellent Level',
        grade: 'A',
        value: '5',
    },
    {
        id: '2',
        name: 'Maintains a High Level',
        grade: 'B',
        value: '4',
    },
    {
        id: '3',
        name: 'Maintains an Acceptable Level',
        grade: 'C',
        value: '3',
    },
    {
        id: '4',
        name: 'Shows Minimal regards for Trait',
        grade: 'D',
        value: '2',
    },
    {
        id: '5',
        name: 'Has no regards for Trait',
        grade: 'E',
        value: '1',
    },
    // {
    //     id: '6',
    //     name: 'extra',
    //     grade: 'E',
    //     value: '0',
    // },
]

export const psychomotorDevelopment: Psychomotor[] = [
    {
        id: '1',
        name: 'Interpersonal Relationship',
        value: '1',
    },
    {
        id: '2',
        name: 'Verbal Fluency',
        value: '4',
    },
    {
        id: '3',
        name: 'Hand writing',
        value: '3',
    },
    {
        id: '4',
        name: 'Games and Sports',
        value: '4',
    },
    {
        id: '5',
        name: 'Handling Skills',
        value: '3',
    },
]
export const affectiveDevelopment: Psychomotor[] = [
    {
        id: '1',
        name: 'Neatness',
        value: '2',
    },
    {
        id: '2',
        name: 'Obedience',
        value: '3',
    },
    {
        id: '3',
        name: 'Honesty',
        value: '1',
    },
    {
        id: '4',
        name: 'Self-Reliance',
        value: '2',
    },
    {
        id: '5',
        name: 'Self-Control',
        value: '4',
    },
]

export const activities: Activties[] = [
    {
        id: '1',
        name: 'Math Guru',
        value: false,
    },
    {
        id: '2',
        name: 'Science Wiz',
        value: true,
    },
    {
        id: '3',
        name: 'Reading Lesson',
        value: true,
    },
    {
        id: '4',
        name: 'Coding',
        value: true,
    },
    {
        id: '5',
        name: 'Arts and Craft',
        value: false,
    },
    {
        id: '6',
        name: 'Football',
        value: true,
    },
    {
        id: '7',
        name: 'Book worm (Reading Club)',
        value: true,
    },
    {
        id: '8',
        name: 'Karate',
        value: false,
    },
    {
        id: '9',
        name: 'Isoko',
        value: false,
    },
    {
        id: '10',
        name: 'Orchestra',
        value: false,
    },
    {
        id: '11',
        name: 'Steppers (Dance)',
        value: false,
    },
    {
        id: '12',
        name: 'After School Care',
        value: false,
    },
]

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

export const abbreviateSubject = (subject: string): string => {
    // Define common words and their abbreviations
    const abbreviationMap: Record<string, string> = {
        Technology: 'Tech',
        Studies: 'Stud.',
        Religious: 'Rel.',
        Creative: 'Creat.',
        Cultural: 'Cult.',
        English: 'Eng.',
        Mathematics: 'Math',
        Agricultural: 'Agri.',
        Science: 'Sci.',
        Computer: 'Comp.',
        Education: 'Edu',
        Economics: 'Econ',
        Health: 'Hlth.',
        Physical: 'Phys.',
        Social: 'Soc.',
    }

    // Split subject name into words
    const rs = subject
        ?.split(' ')
        ?.map(
            (word) =>
                abbreviationMap[word] ||
                word.charAt(0).toUpperCase() + word.slice(1),
        ) // Abbreviate or keep original
        ?.join(' ')

    return toSentenceCase(rs)
}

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
    { value: '2022/2023', label: '2022/2023' },
    { value: '2023/2024', label: '2023/2024' },
    { value: '2024/2025', label: '2024/2025' },
    // { value: '2029/2030', label: '2029/2030' },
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
