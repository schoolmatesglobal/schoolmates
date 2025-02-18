import { OptionType } from '@/@types/common'

export type ECList = {
    skill_type: string
    new_id: number
    id: string
}
export type SkillsList = {
    skill_type: string
    new_id: number
    id: string
    attribute: { name: string }[]
}

export const filterOptions: OptionType[] = [
    { value: 'name', label: 'Name' },
    { value: 'id', label: 'Id' },
]

export const skillTypeOptions: OptionType[] = [
    { value: 'psychomotor skills', label: 'Psychomotor Skills' },
    { value: 'affective disposition', label: 'Affective Disposition' },
    // { value: 'psychomotor report', label: 'Psychomotor Report' },
    // { value: "pupil's monitoring report", label: "Pupil's Monitoring Report" },
]
