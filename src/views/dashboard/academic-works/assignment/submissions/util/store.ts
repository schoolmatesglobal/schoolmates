import { atom } from 'jotai'
import { GetStudentByClassD } from '@/services/api-types'

// Selected student atom for submissions section
export const selectedStudentAtom = atom<GetStudentByClassD | null>(null)

// Active student ID atom (for UI highlighting)
export const activeIdAtom = atom<string>('')

// Modal visibility atom
export const submissionModalAtom = atom<boolean>(false)

// Loading states
export const submissionLoadingAtom = atom<boolean>(false)

// Marking states
export const markingInProgressAtom = atom<Record<string, boolean>>({})

// Filter states for submissions
export const submissionFiltersAtom = atom({
    showMarked: true,
    showUnmarked: true,
    sortBy: 'submitted_at' as 'submitted_at' | 'student_name' | 'marks',
    sortOrder: 'desc' as 'asc' | 'desc',
})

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

// Teacher marks for theory questions
export const teacherMarksAtom = atom<Record<string, string>>({})
