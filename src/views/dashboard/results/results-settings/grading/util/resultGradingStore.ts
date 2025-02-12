import { create } from 'zustand'
import type { TableQueries } from '@/@types/common'
import { filterOptions, OptionType } from './constant'

export const initialTableData: TableQueries = {
    pageIndex: 1,
    pageSize: 10,
    query: '',
    sort: {
        order: '',
        key: '',
    },
}

export type ResultGradingState = {
    tableData: TableQueries
    filterValue: OptionType | null
}

type ResultGradingAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
}

const initialState: ResultGradingState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
}

export const useResultGradingStore = create<
    ResultGradingState & ResultGradingAction
>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
}))
