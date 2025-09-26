import { OptionType } from '@/@types/common'
import { create } from 'zustand'

export type TableData = {
    pageIndex?: number
    pageSize?: number
    query?: string
    sort?: {
        order: '' | 'asc' | 'desc'
        key: string | number
    }
}
export type TableData2 = {
    pageIndex?: number
    pageSize?: number
    query?: string
    sort?: {
        order: '' | 'asc' | 'desc'
        key: string | number
    }
}

type InvoiceStore = {
    tableData: TableData
    setTableData: (data: TableData) => void
    filterValue: OptionType | null
    setFilterValue: (filter: OptionType | null) => void
}

export const useInvoiceStore = create<InvoiceStore>((set) => ({
    tableData: {
        pageIndex: 1,
        pageSize: 20,
        query: '',
        sort: { order: '', key: '' },
    },
    setTableData: (data) => set({ tableData: data }),
    filterValue: null,
    setFilterValue: (filter) => set({ filterValue: filter }),
}))

export const useInvoiceStore2 = create<InvoiceStore>((set) => ({
    tableData: {
        pageIndex: 1,
        pageSize: 20,
        query: '',
        sort: { order: '', key: '' },
    },
    setTableData: (data) => set({ tableData: data }),
    filterValue: null,
    setFilterValue: (filter) => set({ filterValue: filter }),
}))
