import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import {
    GetCurrentAcademicPeriodD,
    GetSubmittedAssignmentAttributes,
} from '@/services/api-types'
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

export const useQuestions = () => {
    const {
        mergedClass: classN,
        // isStudent,
        user,
        // isPreSchool,
    } = useDesignation()

    // console.log({
    //     classN,
    // })

    const selectedSubject = useAtomValue(selectedSubjectAtom)
    const questionType = useAtomValue(selectedTypeAtom)
    const week = useAtomValue(selectedWeekAtom)

    // get current academic period
    const { data, error } = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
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

    // getSubjectByClass for students
    const getSubjectByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS_BY_CLASS_ASSIGNMENT', classN],
        queryFn: () => apiServices.getSubjectByClass(classN),
        // queryFn: () => apiServices.getSubjectByTeacher(),
        enabled: Boolean(classN),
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

            // console.log({
            //     ssData: data,
            //     uniqueSub,
            //     classN,
            // })

            // console.log({
            //     gsData: data,
            // })

            return newsub
        },
    })

    // getAssignment - fetch published assignments for students
    const getAssignment = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_STUDENT_ASSIGNMENT_2',
            data?.period,
            data?.term,
            data?.session,
            questionType,
            week,
            selectedSubject
        ],
        queryFn: () =>
            apiServices.getAssignment(
                data?.period as string,
                data?.term as string,
                data?.session as string,
                questionType,
                week,
                selectedSubject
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
            // Filter by selected subject and only show published assignments
            const dt = data?.data
                ?.filter(
                    (d) =>
                        Number(d?.attributes?.subject_id) ===
                            Number(selectedSubject) &&
                        d?.attributes?.status === 'published', // Only show published assignments to students
                )
                ?.map((d) => ({
                    ...d?.attributes,
                    id: d?.id,
                }))

            const sort = sortArray(dt, 'question_number', 'asc', 'number') || []
            console.log({
                data,
                dt,
                selectedSubject,
                sort,
            })
            return sort
        },
    })

    // getSubmittedAssignment /////////
    const getSubmittedAssignment = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_SUBMITTED_ASSIGNMENT',
            data?.period,
            data?.term,
            data?.session,
            questionType,
            week,
            user?.id,
        ],
        queryFn: () =>
            apiServices.getSubmittedAssignment(
                data?.period as string,
                data?.term as string,
                data?.session as string,
                questionType,
                week,
            ),
        enabled: Boolean(
            data?.period &&
                data?.term &&
                data?.session &&
                questionType &&
                week &&
                selectedSubject &&
                user?.id,
        ),
        select(data) {
            const dt =
                data?.data
                    ?.map((d) => ({
                        ...d?.attributes,
                        id: d?.id,
                    }))
                    ?.filter(
                        (d) =>
                            d?.subject_id === selectedSubject &&
                            Number(d?.student_id) === Number(user?.id),
                    ) || []

            // Group by assignment_id and question_number, then get the latest submission (highest id)
            const latestSubmissions = dt.reduce((acc, current) => {
                const key = `${current.assignment_id}_${current.question_number}`

                if (!acc[key] || parseInt(current.id) > parseInt(acc[key].id)) {
                    acc[key] = current
                }

                return acc
            }, {})

            const uniqueData: GetSubmittedAssignmentAttributes[] =
                Object.values(latestSubmissions)

            console.log({
                dst: data,
                dt,
                uniqueData,
                // selectedSubject,
            })
            return uniqueData
        },
    })

    /////// submitObjectiveAssignment ///////////////////////
    const submitObjectiveAssignment = useMutation({
        mutationFn: apiServices.submitObjectiveAssignment,
    })

    /////// submitTheoryAssignment ///////////////////////
    const submitTheoryAssignment = useMutation({
        mutationFn: apiServices.submitTheoryAssignment,
    })

    useAutoSignOutOn401([
        getSubjects.error,
        getSubjectByClass.error,
        error,
        getAssignment.error,
        submitObjectiveAssignment.error,
        submitTheoryAssignment.error,
        getSubmittedAssignment.error,
    ])

    return {
        getSubjects,
        getSubjectByClass,
        getSubmittedAssignment,
        getAssignment,
        submitObjectiveAssignment,
        submitTheoryAssignment,
        user,
        currentPeriod: data,
    }
}
