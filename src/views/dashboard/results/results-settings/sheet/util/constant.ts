import { OptionType } from '@/@types/common'

export type SheetSetting = {
    id?: string
    name?: string
    value?: string
    compulsory?: boolean
}

export interface OptionState {
    term: OptionType | null
    period: OptionType | null
}

export const termOptions: OptionType[] = [
    { value: 'First Term', label: 'First Term' },
    { value: 'Second Term', label: 'Second Term' },
    { value: 'Third Term', label: 'Third Term' },
]

export const periodOptions: OptionType[] = [
    { value: 'First Half', label: 'First Half / Mid Term' },
    { value: 'Second Half', label: 'Second Half / End Term' },
]

export const settings: SheetSetting[] = [
    {
        id: '1',
        name: 'Academic Session',
        value: '1',
        compulsory: true,
    },
    {
        id: '2',
        name: 'Academic Rating Point',
        value: '1',
        compulsory: true,
    },
    {
        id: '3',
        name: 'Grade Point',
        value: '1',
        compulsory: false,
    },
    {
        id: '4',
        name: 'Monitoring data',
        value: '1',
        compulsory: false,
    },
    {
        id: '4.5',
        name: 'Abacus',
        value: '1',
        compulsory: false,
    },
    {
        id: '5',
        name: 'Extra Curricular Activities',
        value: '1',
        compulsory: false,
    },
    {
        id: '6',
        name: 'Chart Report',
        value: '1',
        compulsory: false,
    },
    {
        id: '7',
        name: 'Comments',
        value: '1',
        compulsory: true,
    },
]
export const settingsEnd: SheetSetting[] = [
    {
        id: '1',
        name: 'Academic Session',
        value: '1',
        compulsory: true,
    },
    {
        id: '2',
        name: 'Academic Rating Point',
        value: '1',
        compulsory: true,
    },
    {
        id: '3',
        name: 'Grade Point',
        value: '1',
        compulsory: false,
    },
    {
        id: '4',
        name: 'Monitoring data',
        value: '1',
        compulsory: false,
    },
    {
        id: '4.5',
        name: 'Abacus',
        value: '1',
        compulsory: false,
    },
    {
        id: '5',
        name: 'Extra Curricular Activities',
        value: '1',
        compulsory: false,
    },
    {
        id: '6',
        name: 'Cummulative Chart Report',
        value: '1',
        compulsory: false,
    },
    {
        id: '7',
        name: 'Comments',
        value: '1',
        compulsory: true,
    },
]
export const settings2: SheetSetting[] = [
    {
        id: '1',
        name: 'Academic Session',
        value: '1',
        compulsory: true,
    },
    {
        id: '2',
        name: 'Comments',
        value: '1',
        compulsory: true,
    },
]
