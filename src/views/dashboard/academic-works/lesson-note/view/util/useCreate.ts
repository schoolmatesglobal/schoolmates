import { OptionType } from '@/@types/common'
import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import _ from 'lodash'
import {
    selectedClassAtom,
    selectedSessionAtom,
    selectedSubjectAtom,
    selectedTermAtom,
    selectedWeekAtom,
} from './store'

const apiServices = new APIServices()

export const useCreate = () => {
    const {
        mergedClass: classN,
        // classID,
        isPreSchool,
        isAdminPrincipal,
    } = useDesignation()

    const selectedSubject = useAtomValue(selectedSubjectAtom)

    const week = useAtomValue(selectedWeekAtom)

    const term = useAtomValue(selectedTermAtom)

    const session = useAtomValue(selectedSessionAtom)

    const classID = useAtomValue(selectedClassAtom)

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

    ////getClasses
    const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_CLASSES'],
        queryFn: () => apiServices.getAllClasses(),
        enabled: isAdminPrincipal,
        select: (data) => {
            const gac =
                data?.data?.map((gc) => {
                    return {
                        value: gc.id,
                        label: gc.attributes.class_name,
                    }
                }) ?? []
            console.log({ gc: data, gac, isAdminPrincipal })
            return gac
        },
    })

    ////get preschool classes //////
    const getPreschoolClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRE_SCHOOL_CLASSES'],
        queryFn: () => apiServices.getPreSchools(),
        enabled: Boolean(isPreSchool),
        select: (data) => {
            // const gac = data?.data?.map((gc) => {
            //     return {
            //         value: gc.attributes.class_name,
            //         label: gc.attributes.class_name,
            //     }
            // })
            const gpsc =
                data?.data?.map((gc) => {
                    return {
                        value: gc.attributes.name,
                        label: gc.attributes.name,
                    }
                }) ?? []
            // console.log({ gpsc: data })
            return gpsc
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

    // get current academic period ////
    // const { data, error } = useQuery({
    //     ...queryOptions,
    //     queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
    //     queryFn: apiServices.getCurrentAcademicPeriod,
    //     enabled: true,
    //     select: (data) => {
    //         // console.log({ capData: data })
    //         const res = data?.data
    //         return res ?? ({} as GetCurrentAcademicPeriodD)
    //     },
    // })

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

    /////////////// getSubjectByClass  /////////////
    const getSubjectByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS_BY_CLASS_ASSIGNMENT', classID],
        // queryFn: () => apiServices.getSubjectByTeacher(),
        queryFn: () => apiServices.getSubjectByClass2(classID as string),
        enabled: Boolean(classID),
        select(data) {
            const uniqueSub = uniqueArray(
                data?.data[0]?.attributes?.subject,
                'name',
            )
            //eslint-disable-next-line
            const newsub = uniqueSub?.map((sub: any) => ({
                value: sub.id,
                label: sub.name,
            }))

            console.log({
                data,
                uniqueSub,
                newsub,
                classN,
            })

            return newsub
        },
    })

    //////// Get Lesson Note ////////
    const getLessonNoteByClass = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_LESSON_NOTE',
            classID,
            selectedSubject,
            week,
            term,
            session,
        ],
        queryFn: () =>
            apiServices.getLessonNoteByClass(
                classID!,
                selectedSubject,
                week,
                term,
                session,
            ),
        // (class_id, subject_id, week, term, session)
        enabled: Boolean(classID && selectedSubject && week && term && session),
        select(data) {
            const dt = data?.data || []

            // const sorted = sortArray(dt, 'attributes.week', 'desc', 'number')
            console.log({ data, dt, classID })
            return dt
        },
    })

    ///////addLessonNote ///////////////////////
    const addLessonNote = useMutation({
        mutationFn: apiServices.addLessonNote,
    })

    //////editLessonNote/////////
    const editLessonNote = useMutation({
        mutationFn: apiServices.editLessonNote,
    })

    //////approveLessonNote/////////
    const approveLessonNote = useMutation({
        mutationFn: apiServices.approveLessonNote,
    })

    ////deleteLessonNote////////
    const deleteLessonNote = useMutation({
        mutationFn: apiServices.deleteLessonNote,
    })

    ////////unApproveLessonNote/////
    const unApproveLessonNote = useMutation({
        mutationFn: apiServices.unApproveLessonNote,
    })

    useAutoSignOutOn401([
        getSubjects.error,
        getSubjectByClass.error,
        // error,
        addLessonNote.error,
        editLessonNote.error,
        approveLessonNote.error,
        deleteLessonNote.error,
        unApproveLessonNote.error,
        getAcademicPeriod.error,
        getLessonNoteByClass.error,
        getCurrentAcademicPeriod.error,
        getPreschoolClasses.error,
        getClasses.error,
    ])

    return {
        getSubjects,
        getSubjectByClass,
        getAcademicPeriod,
        getCurrentAcademicPeriod,
        getLessonNoteByClass,
        getPreschoolClasses,
        getClasses,
        addLessonNote,
        editLessonNote,
        approveLessonNote,
        deleteLessonNote,
        unApproveLessonNote,
    }
}
