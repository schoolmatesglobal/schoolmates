import type { OptionType, TableQueries } from '@/@types/common'
import { create } from 'zustand'
import { filterOptions } from './constant'

type ReportsAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
    setSkillType: (payload: OptionType | null) => void
    setSkillAttributes: (payload: OptionType[] | null) => void
}

export type ReportsState = {
    tableData: TableQueries
    filterValue: OptionType | null
    skillType: OptionType | null
    skillAttributes: OptionType[] | null
}

export const initialTableData: TableQueries = {
    pageIndex: 1,
    pageSize: 20,
    query: '',
    sort: {
        order: '',
        key: '',
    },
}

const initialState: ReportsState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
    skillType: null,
    skillAttributes: null,
}

export const useReportsStore = create<ReportsState & ReportsAction>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
    setSkillType: (payload) => set(() => ({ skillType: payload })),
    setSkillAttributes: (payload) => set(() => ({ skillAttributes: payload })),
}))
