import { create } from 'zustand'
import type { OptionType, TableQueries } from '@/@types/common'
import { filterOptions } from './constant'

type CommentAction = {
    setTableData: (payload: TableQueries) => void
    setFilterValue: (payload: OptionType | null) => void
}

export type CommentState = {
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

const initialState: CommentState = {
    tableData: initialTableData,
    filterValue: filterOptions[0],
}

export const useCommentStore = create<CommentState & CommentAction>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
}))
