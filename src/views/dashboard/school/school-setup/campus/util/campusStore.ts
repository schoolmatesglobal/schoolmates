import { create } from 'zustand'
import { OptionType } from '@/@types/common'

export type TableData = {
    pageIndex: number
    pageSize: number
    sort: {
        order: '' | 'asc' | 'desc'
        key: string | number
    }
    query: string
}

type CampusStore = {
    tableData: TableData
    setTableData: (data: TableData) => void
    filterValue: OptionType | null
    setFilterValue: (filter: OptionType | null) => void
}

export const useCampusStore = create<CampusStore>((set) => ({
    tableData: {
        pageIndex: 1,
        pageSize: 20,
        sort: {
            order: '',
            key: '',
        },
        query: '',
    },
    setTableData: (data) => set({ tableData: data }),
    filterValue: null,
    setFilterValue: (filter) => set({ filterValue: filter }),
}))
