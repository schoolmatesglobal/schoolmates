import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useSubjectStore } from './subjectStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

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
            const sorted = sortArray(sData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredSubject = (id?: string) =>
                sData?.find((s) => s.id === id)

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

    useAutoSignOutOn401([getSubjects.error])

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
