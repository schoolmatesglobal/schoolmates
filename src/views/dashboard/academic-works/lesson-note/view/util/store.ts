import { atom } from 'jotai'

// Form selection atoms
export const selectedWeekAtom = atom<string>('')
export const selectedTermAtom = atom<string>('')
export const selectedSessionAtom = atom<string>('')

export const selectedSubjectAtom = atom<string>('')
export const selectedClassAtom = atom<string>('')
// export const selectedSubjectAtom = atom<string | number>('')
export const selectedTypeAtom = atom<string>('')

// Modal state atoms for objective questions
export const isModalOpenAtom = atom<boolean>(false)
export const isPreviewModeAtom = atom<boolean>(false)
export const isEditModeAtom = atom<boolean>(false)
export const editingIdAtom = atom<string>('')

// Modal state atoms for theory questions
export const isTheoryModalOpenAtom = atom<boolean>(false)
export const isTheoryPreviewModeAtom = atom<boolean>(false)
export const isTheoryEditModeAtom = atom<boolean>(false)
export const editingTheoryQuestionIdAtom = atom<string>('')
export const noteStatusAtom = atom<boolean>(false)

// Question data atom
export const questionDataAtom = atom<{
    question: string
    options: string[]
    correctAnswer: string
    mark: string
}>({
    question: '',
    options: ['', '', '', ''],
    correctAnswer: '',
    mark: '',
})

export const lessonNoteDataAtom = atom<{
    topic: string
    description: string
    file: File | null
    fileName: string
    base64String: string
    error: string
}>({
    topic: '',
    description: '',
    file: null,
    fileName: '',
    base64String: '',
    error: '',
})
