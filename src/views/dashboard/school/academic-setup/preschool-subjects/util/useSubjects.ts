import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import _ from 'lodash'
import { preschoolSubjectsTagValuesAtom, useSubjectStore } from './subjectStore'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { OptionType } from '@/@types/common'

export const useSubjects = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useSubjectStore((state) => state)

    const tagValues = useAtomValue(preschoolSubjectsTagValuesAtom)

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
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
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
        getCurrentAcademicPeriod,
        getAcademicPeriod,
    }
}
