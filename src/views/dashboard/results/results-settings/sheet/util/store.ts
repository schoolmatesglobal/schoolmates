import { atom } from 'jotai'
import {
    OptionState,
    settings,
    settings2,
    settingsEnd,
    SheetSetting,
} from './constant'

export const loadingAtom = atom<boolean>(false)
export const sheetingSettingsAtom = atom<SheetSetting[] | undefined>(settings2)
export const sheetingSettingsAtom2 = atom<SheetSetting[] | undefined>(settings)
export const sheetingSettingsAtom3 = atom<SheetSetting[] | undefined>(
    settingsEnd,
)

export const ptsModalAtom = atom<boolean>(false)
export const ptsValuesAtom = atom<OptionState>({
    term: {
        value: 'First Term',
        label: 'First Term',
    },
    period: {
        value: 'First Half',
        label: 'First Half',
    },
})

export const tagValuesAtom = atom<OptionState>({
    term: {
        value: 'First Term',
        label: 'First Term',
    },
    period: {
        value: 'First Half',
        label: 'First Half',
    },
})
