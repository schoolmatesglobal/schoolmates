import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import {
    useAssignPreschoolSubjectStore,
    assignPreschoolSubjectsTagValuesAtom,
} from './subjectStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useAtomValue } from 'jotai'
import _ from 'lodash'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { OptionType } from '@/@types/common'

export const useSubjects = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useAssignPreschoolSubjectStore((state) => state)

    const tagValues = useAtomValue(assignPreschoolSubjectsTagValuesAtom)

    // get current academic period ////
    const getCurrentAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
            // console.log({ capData: data })
            const res = data?.data
            return res ?? ({} as GetCurrentAcademicPeriodD)
        },
    })

    // get academic period ////
    const getAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_ACADEMIC_PERIOD'],
        queryFn: apiServices.getAcademicPeriod,
        enabled: true,
        select: (data) => {
            const res = data?.data
            const sessionOpts = res?.map((item) => ({
                value: item.session,
                label: item.session,
            }))
            const sorted = _?.sortBy(sessionOpts, 'value')
            const unique = uniqueArray(sorted, 'value')
            console.log({ capData: data, res, sessionOpts, sorted, unique })
            return unique ?? ([] as OptionType[])
        },
    })

    // getAllPreschools
    const getPreschools = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_PRESCHOOLS_ASSIGN'],
        queryFn: () => apiServices.getPreSchools(),
        select(data) {
            // console.log({
            //     dataP: data,
            // })
            const pData = data.data?.map((p) => ({
                id: p.id,
                name: p.attributes.name,
                campus: p.attributes.campus,
            }))
            const sorted = sortArray(pData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredPreschool = (id) => pData?.find((p) => p.id === id)

            return {
                filteredPreschool,
                preschoolList: sorted,
            }
        },
    })
    // getPreschoolSubjects
    const getPreschoolSubjects = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_SUBJECTS_ASSIGN',
            // tagValues.class?.value,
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
        select: (data) => {
            const dt = data?.data?.map((dd) => {
                return {
                    ...dd?.attributes,
                    id: dd?.id,
                }
            })
            const gps = Array.isArray(dt) && dt?.length > 0 ? dt : []

            const uniqueSub = uniqueArray(gps, 'subject')

            // Flatten topics
            const flattened = uniqueSub.flatMap((subject) => {
                if (Array.isArray(subject.topic) && subject.topic.length > 0) {
                    return subject.topic.map((t) => ({
                        ...subject,
                        topic:
                            typeof t === 'object' && t !== null
                                ? t.name
                                : String(t),
                    }))
                } else {
                    return [
                        {
                            ...subject,
                            topic: '',
                        },
                    ]
                }
            })

            // Sort by category (asc), then name (asc)
            const sorted = [...flattened]
                .sort((a, b) => {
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
                .map((st, i) => ({
                    ...st,
                    new_id: i + 1,
                    class: tagValues?.class?.label,
                }))

            console.log({
                sorted,
                dt,
                cpcData: data,
                gps,
                uniqueSub,
            })
            return sorted
        },
    })

    // getPreschoolSubjects by class
    const getPreschoolSubjectsByClass = useQuery({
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
            // const uniqueSub = uniqueArray(gps, 'name')

            // Flatten topics
            const flattened = gps.flatMap((subject) => {
                if (Array.isArray(subject.topic) && subject.topic.length > 0) {
                    return subject.topic.map((t) => ({
                        ...subject,
                        topic:
                            typeof t === 'object' && t !== null
                                ? t.name
                                : String(t),
                    }))
                } else {
                    return [
                        {
                            ...subject,
                            topic: '',
                        },
                    ]
                }
            })

            // Sort by category (asc), then name (asc)
            const sorted = [...flattened]
                .sort((a, b) => {
                    const catA = (a.category || '').toUpperCase()
                    const catB = (b.category || '').toUpperCase()
                    if (catA < catB) return -1
                    if (catA > catB) return 1
                    // If categories are equal, sort by name
                    const nameA = (a.name || '').toUpperCase()
                    const nameB = (b.name || '').toUpperCase()
                    if (nameA < nameB) return -1
                    if (nameA > nameB) return 1
                    return 0
                })
                .map((st, i) => ({
                    ...st,
                    new_id: i + 1,
                    id2: Number(data?.data[0]?.id),
                }))

            console.log({
                sorted,
                dt,
                pssData: data,
                flattened,
                gps,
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
            return apiServices.postPreSchoolSubject({
                subject: data.name,
                category: data.category,
                topic: topicArr,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
            })
        },
    })

    // add preschool subject by class
    const postPreschoolSubjectByClass = useMutation({
        mutationFn: apiServices.postSubjectsByPreSchool,
    })

    // delete preschool subject
    const deleteSubject = useMutation({
        mutationFn: async (id: string) => {
            return apiServices.deletePreSchoolSubjects({ id })
        },
    })

    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
        getPreschoolSubjects.error,
        getPreschoolSubjectsByClass.error,
        deleteSubject.error,
        postSubject.error,
        updateSubject.error,
        postPreschoolSubjectByClass.error,
        getPreschools.error,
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
        getPreschoolSubjectsByClass,
        postPreschoolSubjectByClass,
        getPreschools,
        getCurrentAcademicPeriod,
        getAcademicPeriod,
    }
}
