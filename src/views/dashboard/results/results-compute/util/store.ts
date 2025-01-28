import { atom } from 'jotai'
// import { atomWithReset, useResetAtom } from 'jotai/utils'
import { GetStudentByClassD } from '@/services/api-types'
import { OptionState } from './constant'

export type ComputedSubject = {
    id: number
    subject: string
    score: string
    grade: string
}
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
export const activeIdAtom = atom<string | null>(null)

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
