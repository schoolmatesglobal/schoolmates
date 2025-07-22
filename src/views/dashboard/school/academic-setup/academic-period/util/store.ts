import { atom } from 'jotai'
import { OptionState } from './constant'

export const settingsAtom = atom<string>('1')

export const ptsValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
})
export const ptsValuesAtom2 = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    assessment: null,
})