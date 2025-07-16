import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useSubjectStore } from './subjectStore'

export const useSubjects = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useSubjectStore((state) => state)
    // const user = useSessionUser((state) => state.user)

    // getAllSubjects
    const getSubjects = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS'],
        queryFn: () => apiServices.getAllSubjects(),
        // enabled: !user?.is_preschool,
        select(data) {
            const sData = data.data?.map((s) => ({
                id: s.id,
                subject: s.attributes.subject,
                class_name: s.attributes.class_name,
            }))
            // Remove duplicates by subject (case-insensitive), keeping first occurrence
            const seenSubjects = new Set<string>()
            const uniqueSData = sData?.filter((st) => {
                const subj = st.subject?.toLowerCase() || ''
                if (seenSubjects.has(subj)) return false
                seenSubjects.add(subj)
                return true
            })
            const sorted = sortArray(uniqueSData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredSubject = (id?: string) =>
                uniqueSData?.find((s) => s.id === id)

            // console.log({ sorted, sData, data })
            return {
                filteredSubject,
                subjectList: sorted,
            }
        },
    })

    // updateSubject
    const updateSubject = useMutation({
        mutationFn: apiServices.updateSubject,
    })
    // addSubject
    const postSubject = useMutation({
        mutationFn: apiServices.addSubject,
    })
    // deleteSubject
    const deleteSubject = useMutation({
        mutationFn: apiServices.deleteSubject,
    })

    useAutoSignOutOn401([
        getSubjects.error,
        deleteSubject.error,
        postSubject.error,
        updateSubject.error,
    ])

    return {
        updateSubject,
        postSubject,
        deleteSubject,
        getSubjects,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
