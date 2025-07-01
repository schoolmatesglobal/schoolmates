import { create } from 'zustand'
import type { OptionType, TableQueries } from '@/@types/common'
import { filterOptions } from './constant'

type SubjectAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
}

export type SubjectState = {
    tableData: TableQueries
    filterValue: OptionType | null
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

const initialState: SubjectState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
}

export const useSubjectStore = create<SubjectState & SubjectAction>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
}))
