import { OptionType } from '@/@types/common'

export type GradeList = {
    grade: string
    score_from: string
    score_to: string
    remark: string
    new_id: number
    id: string
}
export type GradePointList = {
    campus: string
    grade_point: string
    id: number
    key_range: string
    max_mark: string
    min_mark: string
    new_id: number
    remark: string
    sch_id: string
}

export const filterOptions: OptionType[] = [
    { value: 'remark', label: 'Remark' },
    { value: 'grade', label: 'Grade' },
    { value: 'score_from', label: 'Grade Min' },
    { value: 'score_to', label: 'Grade Max' },
]
