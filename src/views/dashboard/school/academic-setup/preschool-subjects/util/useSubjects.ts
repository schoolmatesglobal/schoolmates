import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { preschoolSubjectsTagValuesAtom, useSubjectStore } from './subjectStore'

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
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues.session?.value,
        ],
        enabled: Boolean(
            tagValues.period?.value &&
                tagValues.term?.value &&
                tagValues.session?.value,
        ),
        queryFn: () =>
            apiServices.getPreSchoolSubjects(
                tagValues.period?.value as string,
                tagValues.term?.value as string,
                tagValues.session?.value as string,
            ),
        // apiServices.getPreSchoolSubjectsByClass(
        //     tagValues.period?.value as string,
        //     tagValues.term?.value as string,
        //     tagValues.session?.value as string,
        //     tagValues.class?.value as string,
        // ),
        select: (data) => {
            const dt = data?.data?.map((dd) => {
                return {
                    ...dd?.attributes,
                    id: dd?.id,
                }
            })
            const gps = Array.isArray(dt) && dt?.length > 0 ? dt : []

            const uniqueSub = uniqueArray(gps, 'subject').sort((a, b) => {
                const catA = (a.category || '').toUpperCase()
                const catB = (b.category || '').toUpperCase()
                if (catA < catB) return -1
                if (catA > catB) return 1
                // If categories are equal, sort by name
                const nameA = (a.subject || '').toUpperCase()
                const nameB = (b.subject || '').toUpperCase()
                if (nameA < nameB) return -1
                if (nameA > nameB) return 1
                return 0
            })

            const sorted = uniqueSub?.map((st, i) => ({
                ...st,
                new_id: i + 1,
            }))

            // const sorted = sortArray(uniqueSub, 'name', 'asc', 'string')?.map(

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
            return apiServices.deletePreSchoolSubjects(id)
        },
    })

    useAutoSignOutOn401([
        getPreschoolSubjects.error,
        deleteSubject.error,
        postSubject.error,
        updateSubject.error,
    ])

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
