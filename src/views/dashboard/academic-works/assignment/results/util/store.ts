import { atom } from 'jotai'
import { GetStudentByClassD } from '@/services/api-types'

// Selected student atom for results section
export const selectedStudentAtom = atom<GetStudentByClassD | null>(null)

// Active student ID atom (for UI highlighting)
export const activeIdAtom = atom<string>('')

// Modal visibility atom
export const resultModalAtom = atom<boolean>(false)

// Loading states
export const resultLoadingAtom = atom<boolean>(false)
export const resultsLoadingAtom = atom<boolean>(false)

// Filter states for results (view-only)
export const resultFiltersAtom = atom({
    sortBy: 'submitted_at' as 'submitted_at' | 'student_name' | 'marks',
    sortOrder: 'desc' as 'asc' | 'desc',
})

export const selectedWeekAtom = atom<string>('')
export const selectedSubjectAtom = atom<string>('')
export const selectedTypeAtom = atom<string>('')

// Student answer atoms for objective questions (view-only)
//eslint-disable-next-line
export const studentObjectiveAnswersAtom = atom<any[]>([])

// Student answer atoms for theory questions (view-only)
//eslint-disable-next-line
export const studentTheoryAnswersAtom = atom<any[]>([])