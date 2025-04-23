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