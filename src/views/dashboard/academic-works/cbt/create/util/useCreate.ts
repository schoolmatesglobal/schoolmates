import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import {
    selectedSubjectAtom,
    selectedTypeAtom,
    selectedWeekAtom,
} from './store'

const apiServices = new APIServices()

export const useCreate = () => {
    const {
        mergedClass: classN,
        classID,
        // isStudent,
        // user,
        // isPreSchool,
    } = useDesignation()

    const selectedSubject = useAtomValue(selectedSubjectAtom)

    const questionType = useAtomValue(selectedTypeAtom)
    const week = useAtomValue(selectedWeekAtom)

    // get current academic period ////
    const { data, error } = useQuery({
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

    ////////getAssignment////////
    const getAssignment = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_ASSIGNMENT',
            data?.period,
            data?.term,
            data?.session,
            questionType,
            week,
            selectedSubject,
        ],
        queryFn: () =>
            apiServices.getAssignment(
                data?.period as string,
                data?.term as string,
                data?.session as string,
                questionType,
                week,
                selectedSubject,
            ),
        enabled: Boolean(
            data?.period &&
                data?.term &&
                data?.session &&
                questionType &&
                week &&
                selectedSubject,
        ),
        select(data) {
            const dt =
                data?.data?.filter(
                    (d) =>
                        Number(d?.attributes?.subject_id) ===
                        Number(selectedSubject),
                ) || []
            console.log({ data, dt, selectedSubject })
            return dt
        },
    })

    ///////addEndOfTermResult ///////////////////////
    const addObjectiveAssignment = useMutation({
        mutationFn: apiServices.addObjectiveAssignment,
    })

    ///////addTheoryAssignment ///////////////////////
    const addTheoryAssignment = useMutation({
        mutationFn: apiServices.addTheoryAssignment,
    })

    //////editObjectiveAssignment/////////
    const editObjectiveAssignment = useMutation({
        mutationFn: apiServices.editObjectiveAssignment,
    })

    //////editTheoryAssignment/////////
    const editTheoryAssignment = useMutation({
        mutationFn: apiServices.editTheoryAssignment,
    })

    ////deleteAssignment////////
    const deleteAssignment = useMutation({
        mutationFn: apiServices.deleteAssignment,
    })

    ////////publishAssignment/////
    const publishAssignment = useMutation({
        mutationFn: apiServices.publishAssignment,
    })

    // console.log({
    //     data,
    // })

    useAutoSignOutOn401([
        getSubjects.error,
        getSubjectByClass.error,
        error,
        addObjectiveAssignment.error,
        addTheoryAssignment.error,
        editObjectiveAssignment.error,
        editTheoryAssignment.error,
        deleteAssignment.error,
        publishAssignment.error,
        getAssignment.error,
    ])

    return {
        getSubjects,
        getSubjectByClass,
        getAssignment,
        addObjectiveAssignment,
        addTheoryAssignment,
        editObjectiveAssignment,
        editTheoryAssignment,
        deleteAssignment,
        publishAssignment,
        currentAcademicPeriod: data,
    }
}
