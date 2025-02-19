import { atom } from 'jotai'
import {
    GetEndOfTermResultsD,
    GetMidTermResultD,
    GetResultTypeD,
    GetStudentByClassD,
} from '@/services/api-types'
import {
    abacusOptionState,
    ComputedActivity,
    ComputedSubject,
    MaxScoreType,
    OptionState,
} from './constant'

// Atoms for Result Compute state

export const selectedStudentAtom = atom<GetStudentByClassD | null>(null)
export const ptsModalAtom = atom<boolean>(false)
export const ptsValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
})
export const tagValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
})
export const activeIdAtom = atom<string | null | undefined>(null)
export const resultTypeAtom = atom<GetResultTypeD | undefined>(undefined)

export const scoreTypeAtom = atom<MaxScoreType>((get) => {
    const maxScore = get(resultTypeAtom)?.has_two_assessment === 1 ? 20 : 40
    const exam = get(resultTypeAtom)?.exam
    const has_two_assessment = get(resultTypeAtom)?.has_two_assessment
    return {
        maxScore,
        exam,
        has_two_assessment,
    }
})

// First Half //////
export const resultStatusAtom = atom<string | undefined>('Not-computed')
export const subjectsLoadingAtom = atom<boolean>(false)
export const teacherCommentAtom = atom<string | undefined>('')
export const computedSubjectsAtom = atom<ComputedSubject[] | undefined>([])
export const resultStatusCheckAtom = atom<boolean>(false)

// Second Half ///////
export const resultStatusAtom2 = atom<string | undefined>('Not-computed')
export const subjectsLoadingAtom2 = atom<boolean>(false)
export const teacherCommentAtom2 = atom<string | undefined>('')
export const computedSubjectsAtom2 = atom<ComputedSubject[] | undefined>([])
export const resultStatusCheckAtom2 = atom<boolean>(false)
export const schoolOpenedAtom = atom<string | undefined>('0')
export const timesPresentAtom = atom<string | undefined>('0')
export const timesAbsentAtom = atom<string | undefined>((get) => {
    const timesPresent = get(timesPresentAtom)
    const schoolOpened = get(schoolOpenedAtom)
    return (Number(schoolOpened) - Number(timesPresent)).toString()
})
export const hosCommentAtom = atom<string | undefined>('')
export const psychomotorAtom = atom<abacusOptionState | undefined>({
    name: null,
})
export const abacusAtom = atom<abacusOptionState | undefined>({
    name: null,
})
export const activitiesAtom = atom<ComputedSubject[] | undefined>([])
export const extraActivitiesAtom = atom<ComputedActivity[] | undefined>([])
// export const resultsAtom = atom<object | undefined>({})
export const additionalCredsAtom = atom<Partial<GetMidTermResultD> | undefined>(
    {},
)
export const additionalCredsAtom2 = atom<
    Partial<GetEndOfTermResultsD> | undefined
>({})
