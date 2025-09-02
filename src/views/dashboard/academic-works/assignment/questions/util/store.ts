import { atom } from 'jotai'

// Form selection atoms for student questions view
export const selectedWeekAtom = atom<string>('')
export const selectedSubjectAtom = atom<string>('')
// export const selectedSubjectAtom = atom<string | number>('')
export const selectedTypeAtom = atom<string>('')

// Student answer atoms for objective questions
//eslint-disable-next-line
export const studentObjectiveAnswersAtom = atom<any[]>([])

// Student answer atoms for theory questions
//eslint-disable-next-line
export const studentTheoryAnswersAtom = atom<any[]>([])

// Assignment submission state
export const isSubmittingAtom = atom<boolean>(false)
export const submissionStatusAtom = atom<
    'idle' | 'submitting' | 'submitted' | 'error'
>('idle')
