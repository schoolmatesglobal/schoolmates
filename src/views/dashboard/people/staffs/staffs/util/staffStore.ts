import { create } from 'zustand'
import type { OptionType, TableQueries } from '@/@types/common'
import { filterOptions } from './constant'

type StaffAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
}

export type StaffState = {
    tableData: TableQueries
    filterValue: OptionType | null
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

const initialState: StaffState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
}

export const useStaffStore = create<StaffState & StaffAction>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
}))