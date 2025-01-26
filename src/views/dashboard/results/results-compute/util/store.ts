import { atom } from 'jotai'
// import { atomWithReset, useResetAtom } from 'jotai/utils'
import { GetStudentByClassD } from '@/services/api-types'
import { OptionState } from './constant'


// Atoms for Result Compute state
export const selectedStudentAtom = atom<GetStudentByClassD | null>(null)
export const ptsModalAtom = atom<boolean>(false)
export const ptsValuesAtom = atom<OptionState>({
    period: null,
    term: null,
    session: null,
})
export const tagValuesAtom = atom<OptionState>({
    period: null,
    term: null,
    session: null,
})
export const activeIdAtom = atom<string | null>(null)













