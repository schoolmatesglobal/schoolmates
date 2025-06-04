import { ScoreSettings } from '@/@types/common'
import { GetResultTypeD, GetStudentByClassD } from '@/services/api-types'
import { atom } from 'jotai'
import {
    abacusOptionState,
    ComputedActivity,
    ComputedSubject,
    MaxScoreType,
    OptionState,
} from './constant'

export const selectedStudentAtom = atom<GetStudentByClassD | null>(null)
export const ptsModalAtom = atom<boolean>(false)
export const ptsValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
    class: null,
})
export const tagValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
    class: null,
})
export const activeIdAtom = atom<string | null | undefined>(null)
export const resultTypeAtom = atom<GetResultTypeD | undefined>(undefined)
export const scoreSettingsAtom = atom<ScoreSettings | undefined>(undefined)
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
export const schoolLogoUrlAtom = atom<string | null | undefined>(null)

// First Half //////
export const resultStatusAtom = atom<string | undefined>('Not-computed')
export const subjectsLoadingAtom = atom<boolean>(false)
export const teacherCommentAtom = atom<string | undefined>('')
export const computedSubjectsAtom = atom<ComputedSubject[] | undefined>([])
export const resultStatusCheckAtom = atom<boolean>(false)
export const assessmentAtom = atom<ComputedSubject[] | undefined>([])
export const assessment1Atom = atom<ComputedSubject[] | undefined>([])
export const assessment2Atom = atom<ComputedSubject[] | undefined>([])
export const assessment3Atom = atom<ComputedSubject[] | undefined>([])
export const assessment4Atom = atom<ComputedSubject[] | undefined>([])

// Second Half ///////
export const resultStatusAtom2 = atom<string | undefined>('Not-computed')
export const midtermStatusAtom = atom<string | undefined>('Not-computed')
export const assess1StatusAtom = atom<string | undefined>('Not-computed')
export const assess2StatusAtom = atom<string | undefined>('Not-computed')
export const assess3StatusAtom = atom<string | undefined>('Not-computed')
export const assess4StatusAtom = atom<string | undefined>('Not-computed')
export const examStatusAtom = atom<string | undefined>('Not-computed')
export const subjectsLoadingAtom2 = atom<boolean>(false)
export const teacherCommentAtom2 = atom<string | undefined>('')
export const examAtom = atom<ComputedSubject[] | undefined>([])
export const assessmentAtom2 = atom<ComputedSubject[] | undefined>([])
export const assessment1Atom2 = atom<ComputedSubject[] | undefined>([])
export const assessment2Atom2 = atom<ComputedSubject[] | undefined>([])
export const assessment3Atom2 = atom<ComputedSubject[] | undefined>([])
export const assessment4Atom2 = atom<ComputedSubject[] | undefined>([])
export const resultStatusCheckAtom2 = atom<boolean>(false)
export const schoolOpenedAtom = atom<string | undefined>('0')
export const timesPresentAtom = atom<string | undefined>('0')
export const timesAbsentAtom = atom<string | number | undefined>((get) => {
    const timesPresent = get(timesPresentAtom)
    const schoolOpened = get(schoolOpenedAtom)
    return (Number(schoolOpened) - Number(timesPresent)).toString()
})
export const hosCommentAtom = atom<string | undefined>('')
export const abacusAtom = atom<abacusOptionState | undefined>({
    name: null,
})
export const activitiesAtom = atom<ComputedSubject[] | undefined>([])
export const extraActivitiesAtom = atom<ComputedActivity[] | undefined>([])
