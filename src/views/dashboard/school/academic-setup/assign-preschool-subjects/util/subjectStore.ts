import { create } from 'zustand'
import { atom } from 'jotai'
import type { OptionType, TableQueries } from '@/@types/common'
import { filterOptions } from './constant'

// Add OptionState type for tag values
export type OptionState = {
    session: OptionType | null
    term: OptionType | null
    period: OptionType | null
    class: OptionType | null
}

// Atom to store tag values for assign-preschool-subjects
export const assignPreschoolSubjectsTagValuesAtom = atom<OptionState>({
    session: null,
    term: null,
    period: null,
    class: null,
})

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

export const useAssignPreschoolSubjectStore = create<
    SubjectState & SubjectAction
>((set) => ({
    ...initialState,
    setTableData: (payload) => set(() => ({ tableData: payload })),
    setFilterValue: (payload) => set(() => ({ filterValue: payload })),
}))
