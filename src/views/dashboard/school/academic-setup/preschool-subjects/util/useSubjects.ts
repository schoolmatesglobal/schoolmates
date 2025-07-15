import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useSubjectStore, preschoolSubjectsTagValuesAtom } from './subjectStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useAtomValue } from 'jotai'

export const useSubjects = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useSubjectStore((state) => state)

    const tagValues = useAtomValue(preschoolSubjectsTagValuesAtom)

    // getPreschoolSubjects
    const getPreschoolSubjects = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_SUBJECTS',
            tagValues.class?.value,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues.session?.value,
        ],
        enabled: Boolean(
            tagValues.class?.value &&
                tagValues.period?.value &&
                tagValues.term?.value &&
                tagValues.session?.value,
        ),
        queryFn: () =>
            apiServices.getPreSchoolSubjectsByClass(
                tagValues.period?.value as string,
                tagValues.term?.value as string,
                tagValues.session?.value as string,
                tagValues.class?.value as string,
            ),
        select: (data) => {
            const dt = data?.data[0]?.attributes ?? []
            const gps =
                Array.isArray(dt?.subjects) && dt?.subjects?.length > 0
                    ? dt?.subjects
                    : []
            const uniqueSub = uniqueArray(gps, 'name')

            const sorted = sortArray(uniqueSub, 'name', 'asc', 'string')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                    id2: Number(data?.data[0]?.id),
                }),
            )
            console.log({
                sorted,
                uniqueSub,
                dt,
                dst: data,
            })
            return sorted
        },
    })

    // update preschool subject
    const updateSubject = useMutation({
        mutationFn: async (data: {
            id: string | number
            name: string
            category: string
            topics: string[]
        }) => {
            // Convert topics array to array of { name: string }
            const topicArr = Array.isArray(data.topics)
                ? data.topics.map((t) => ({ name: t }))
                : []
            return apiServices.editPreSchoolSubject({
                id: data.id,
                subject: data.name,
                category: data.category,
                topic: topicArr,
            })
        },
    })
    // add preschool subject
    const postSubject = useMutation({
        mutationFn: async (data: {
            name: string
            category: string
            topics: string[]
        }) => {
            const topicArr = Array.isArray(data.topics)
                ? data.topics.map((t) => ({ name: t }))
                : []

            console.log({
                data,
                topicArr,
            })
            return apiServices.postPreSchoolSubject({
                subject: data.name,
                category: data.category,
                topic: topicArr,
                // class: tagValues.class?.value,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
            })
        },
    })
    // delete preschool subject
    const deleteSubject = useMutation({
        mutationFn: async (id: string) => {
            return apiServices.deletePreSchoolSubjects({ id })
        },
    })

    useAutoSignOutOn401([getPreschoolSubjects.error])

    return {
        updateSubject,
        postSubject,
        deleteSubject,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        getPreschoolSubjects,
    }
}
