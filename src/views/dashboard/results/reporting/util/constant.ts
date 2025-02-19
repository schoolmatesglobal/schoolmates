import { OptionType } from '@/@types/common'

export type ECList = {
    report_type: string
    new_id: number
    id: string
}
export type SkillsList = {
    report_type: string
    new_id: number
    id: string
    attribute: { name: string }[]
}

export const filterOptions: OptionType[] = [
    { value: 'name', label: 'Name' },
    { value: 'id', label: 'Id' },
]

export const skillTypeOptions: OptionType[] = [
    { value: "pupil's monitoring report", label: "Pupil's Monitoring Report" },
    { value: 'psychomotor report', label: 'Psychomotor Report' },
    // { value: 'psychomotor report', label: 'Psychomotor Report' },
    // { value: "pupil's monitoring report", label: "Pupil's Monitoring Report" },
]
