import { OptionType } from "@/@types/common"

export type GradeList = {
    grade: string
    score_from: string
    score_to: string
    remark: string
    new_id: number
    id: string
}



export const filterOptions: OptionType[] = [
    { value: 'remark', label: 'Remark' },
    { value: 'grade', label: 'Grade' },
    { value: 'score_from', label: 'Grade Min' },
    { value: 'score_to', label: 'Grade Max' },
]


