import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import {
    GetCurrentAcademicPeriodD,
    GetStudentByClassD,
    GetSubmittedAssignmentAttributes,
} from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import {
    selectedStudentAtom,
    selectedSubjectAtom,
    selectedTypeAtom,
    selectedWeekAtom,
} from './store'

const apiServices = new APIServices()

export const useSubmissions = () => {
    const { mergedClass: classN, user } = useDesignation()

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const selectedSubject = useAtomValue(selectedSubjectAtom)
    const questionType = useAtomValue(selectedTypeAtom)
    const week = useAtomValue(selectedWeekAtom)

    console.log({ selectedStudent })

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
        queryKey: ['GET_SUBJECTS_SUBMISSIONS'],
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

    // getSubjectByClass for teachers
    const getSubjectByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS_BY_CLASS_SUBMISSIONS', classN],
        queryFn: () => apiServices.getSubjectByClass(classN),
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

            return newsub
        },
    })

    // getStudentsByClass - get students for teacher to view submissions
    const getStudentsByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENTS_BY_CLASS_SUBMISSIONS', classN],
        queryFn: () => apiServices.getStudentByClass(classN),
        enabled: Boolean(classN),
        select(data) {
            const students = data?.data?.map((student) => ({
                ...student.attributes,
                id: student.id,
            })) as GetStudentByClassD[]

            return students
        },
    })

    // getAssignment - fetch published assignments for students
    const getAssignment = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_STUDENT_ASSIGNMENT',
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

    //// getMarkedAssignmentByStudentId ////
    const getMarkedAssignmentByStudentId = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_MARKED_ASSIGNMENT_BY_STUDENT_ID',
            selectedStudent?.id,
            data?.period,
            data?.term,
            data?.session,
            questionType,
            week,
        ],
        queryFn: () =>
            apiServices.getMarkedAssignmentByStudentId(
                selectedStudent?.id as string,
                data?.period as string,
                data?.term as string,
                data?.session as string,
                questionType,
                week,
            ),
        enabled: Boolean(
            selectedStudent?.id &&
                data?.period &&
                data?.term &&
                data?.session &&
                questionType &&
                week,
        ),
        select(data) {
            const dt = data?.data?.map((d) => ({
                ...d?.attributes,
                id: d?.id,
            }))
            console.log({
                mData: data,
                dt
            })
            return dt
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
            selectedStudent?.id,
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
                selectedStudent?.id,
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
                            Number(d?.student_id) ===
                                Number(selectedStudent?.id),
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

    // getAssignmentSubmissions - get submissions for specific assignment and student
    const getAssignmentSubmissions = useQuery({
        ...queryOptions,
        queryKey: ['GET_ASSIGNMENT_SUBMISSIONS_DETAIL'],
        queryFn: () => Promise.resolve({ data: [] }), // TODO: Implement actual API call
        enabled: false, // Will be enabled when assignment and student are selected
    })

    // submitMarkedTheoryAssignment - mark theory assignment submission
    const submitMarkedTheoryAssignment = useMutation({
        mutationFn: apiServices.submitMarkedTheoryAssignment,
    })
    // editMarkedTheoryAssignment - mark theory assignment submission
    const editMarkedTheoryAssignment = useMutation({
        mutationFn: apiServices.editMarkedTheoryAssignment,
    })

    useAutoSignOutOn401([
        error,
        getSubmittedAssignment.error,
        getAssignmentSubmissions.error,
        getAssignment.error,
        editMarkedTheoryAssignment.error,
        submitMarkedTheoryAssignment.error,
        getMarkedAssignmentByStudentId.error,
    ])

    return {
        // Data queries
        currentPeriod: data,
        getSubjects,
        getSubjectByClass,
        getStudentsByClass,
        getSubmittedAssignment,
        getAssignmentSubmissions,
        getAssignment,
        getMarkedAssignmentByStudentId,

        // Mutations
        submitMarkedTheoryAssignment,
        editMarkedTheoryAssignment,

        // User info
        user,
    }
}
