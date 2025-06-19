// import { GetStudentByClassD } from '@/services/api-types'
// import { create } from 'zustand'
// import { persist, createJSONStorage } from 'zustand/middleware'
// import { OptionState } from './constant'

// type ResultComputeStore = {
//     selectedStudent: GetStudentByClassD | null
//     ptsModal: boolean
//     ptsValues: OptionState
//     tagValues: OptionState
//     activeId: string | null

//     // Actions
//     setSelectedStudent: (value: GetStudentByClassD | null) => void
//     setPtsModal: (value: boolean) => void
//     setPtsValues: (value: OptionState) => void
//     setTagValues: (value: OptionState) => void
//     setActiveId: (id: string | null) => void

//     // Reset store to its initial state
//     reset: () => void
// }

// const initialState: Pick<
//     ResultComputeStore,
//     'selectedStudent' | 'ptsModal' | 'ptsValues' | 'tagValues' | 'activeId'
// > = {
//     selectedStudent: null,
//     ptsModal: false,
//     ptsValues: {
//         period: null,
//         term: null,
//         session: null,
//     },
//     tagValues: {
//         period: null,
//         term: null,
//         session: null,
//     },
//     activeId: null,
// }

// // Create the store with only selectedStudent persisted
// export const useResultComputeStore = create<ResultComputeStore>()(
//     persist(
//         (set) => ({
//             ...initialState,

//             setSelectedStudent: (value) => set({ selectedStudent: value }),
//             setPtsModal: (value) => set({ ptsModal: value }),
//             setPtsValues: (value) => set({ ptsValues: value }),
//             setTagValues: (value) => set({ tagValues: value }),
//             setActiveId: (id) => set({ activeId: id }),

//             reset: () =>
//                 set(() => ({
//                     ...initialState,
//                 })),
//         }),
//         {
//             name: 'result-compute-persists', // Key for sessionStorage
//             partialize: (state) => ({
//                 activeId: state.activeId,
//                 selectedStudent: state.selectedStudent,
//             }),
//             storage: createJSONStorage(() => sessionStorage),
//             //   storage: {
//             //     getItem: (key) => sessionStorage.getItem(key),
//             //     setItem: (key, value) => sessionStorage.setItem(key, value),
//             //     removeItem: (key) => sessionStorage.removeItem(key),
//             //   },
//         },
//     ),
// )
