import { atom } from 'jotai'
import { OptionState } from './constant'

export const ptsModalAtom = atom<boolean>(false)
export const ptsValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    class: null,
    // period: null,
    // assessment: null,
})

export const tagValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    class: null,
    // period: null,
    // assessment: null,
})
