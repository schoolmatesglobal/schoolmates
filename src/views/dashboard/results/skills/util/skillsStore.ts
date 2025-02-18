import { create } from 'zustand'
import type { OptionType, TableQueries } from '@/@types/common'
import { filterOptions, skillTypeOptions } from './constant'

type SkillsAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
    setSkillType: (payload: OptionType | null) => void
    setSkillAttributes: (payload: OptionType[] | null) => void
}

export type SkillsState = {
    tableData: TableQueries
    filterValue: OptionType | null
    skillType: OptionType | null
    skillAttributes: OptionType[] | null
}

export const initialTableData: TableQueries = {
    pageIndex: 1,
    pageSize: 10,
    query: '',
    sort: {
        order: '',
        key: '',
    },
}

const initialState: SkillsState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
    skillType: null,
    skillAttributes: null,
}

export const useSkillsStore = create<SkillsState & SkillsAction>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
    setSkillType: (payload) => set(() => ({ skillType: payload })),
    setSkillAttributes: (payload) => set(() => ({ skillAttributes: payload })),
}))
