import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAssignSubjectStore } from './assignSubjectStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useAssignSubjects = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useAssignSubjectStore((state) => state)

    // getAllSubjects
    const getSubjects = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS'],
        queryFn: () => apiServices.getAllSubjects(),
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

            return {
                filteredSubject,
                subjectList: sorted,
            }
        },
    })

    // getAllClasses for Assign Subjects
    const getAssignClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_ASSIGN_CLASSES'],
        queryFn: () => apiServices.getAllClasses(),
        select(data) {
            const cData = data.data?.map((c) => ({
                id: c.id,
                class_name: c.attributes.class_name,
                campus: c.attributes.campus,
                sub_class: Array.isArray(c.attributes.sub_class)
                    ? c.attributes.sub_class
                    : [],
            }))
            const sorted = sortArray(cData, 'class_name', 'asc', 'string')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredClass = (id) => cData?.find((c) => c.id === id)

            // console.log({ sorted, data, cData })
            return {
                filteredClass,
                classList: sorted,
            }
        },
    })

    // assignSubjectsToClass
    const assignSubjectsToClass = useMutation({
        mutationFn: apiServices.assignSubjectsToClass,
    })

    // getAssignedSubjects for a class
    const getAssignedSubjects = (selectedClass) =>
        useQuery({
            ...queryOptions,
            queryKey: ['GET_SUBJECTS_BY_CLASS2', selectedClass],
            queryFn: () =>
                selectedClass
                    ? apiServices.getSubjectByClass2(selectedClass)
                    : Promise.resolve(null),
            enabled: !!selectedClass,
            select(data) {
                // Normalize to an array of subject names and the full subject objects
                const subjectArr = data?.data?.[0]?.attributes?.subject || []
                console.log({
                    data,
                    subjectArr,
                })
                return {
                    assignedSubjectNames: subjectArr.map((s) => s.name),
                    fullSubjectData: subjectArr,
                }
            },
        })

    useAutoSignOutOn401([
        getSubjects.error,
        getAssignClasses.error,
        assignSubjectsToClass.error,
        // getAssignedSubjects.error,
    ])

    return {
        getSubjects,
        getAssignClasses,
        getAssignedSubjects,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        assignSubjectsToClass,
    }
}
