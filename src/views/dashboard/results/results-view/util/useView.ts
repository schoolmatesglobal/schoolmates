import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase, uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { selectedStudentAtom, tagValuesAtom } from './store'
import {
    GetCummulativeScoreD,
    GetEndOfTermResultsD,
    GetMidTermResultD,
    GetYearlyClassAverageAPR,
} from '@/services/api-types'
import { useDesignation } from '@/utils/useDesignation'

export const useView = () => {


    const apiServices = new APIServices()


    const { mergedClass, isAdminPrincipal, isStudent, user } = useDesignation()

    // const user = useSessionUser((state) => state.user)

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    // const clas = user?.class_assigned ? user?.class_assigned : user.class
    // const isAdminPrincipal =
    //     user?.authority?.some(
    //         (auth) =>
    //             auth === 'admin' ||
    //             auth === 'principal' ||
    //             auth === 'superadmin',
    //     ) ?? false
    // const isStudent =
    //     user?.authority?.some((auth) => auth === 'student') ?? false
    
    const classN = isAdminPrincipal ? tagValues?.class?.value : mergedClass

    ////getResultType
    const getResultType = useQuery({
        ...queryOptions,
        queryKey: ['GET_RESULT_TYPE_VIEW'],
        queryFn: () => apiServices.getResultType(),
        select: (data) => {
            const gr = data?.data

            // console.log({ grdata: data, gr })
            return gr
        },
    })

    const studentId = isStudent ? user?.id : selectedStudent?.id

    ////getClasses
    const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_CLASSES'],
        queryFn: () => apiServices.getAllClasses(),
        enabled: isAdminPrincipal,
        select: (data) => {
            const gac = data?.data?.map((gc) => {
                return {
                    value: gc.attributes.class_name,
                    label: gc.attributes.class_name,
                }
            })
            console.log({ gc: data, gac })
            return gac
        },
    })

    /////// getStudentByClassName/////////////
    const getStudentByClassName = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENT_BY_CLASS_VIEW', classN],
        queryFn: () => apiServices.getStudentByClass(classN),
        enabled: Boolean(classN),
        select(data) {
            const fm = data?.data?.map((dt, i) => {
                return {
                    ...dt.attributes,
                    new_id: i + 1,
                    id: dt.id,
                }
            })

            console.log({ fm, sdata: data })

            return fm
        },
    })

    /////////////// getSubjectByClass  /////////////
    const getSubjectByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS_BY_CLASS_COMPUTE', classN],
        queryFn: () => apiServices.getSubjectByClass(classN),
        enabled: Boolean(classN),

        select(data) {
            const uniqueSub = uniqueArray(
                data?.data[0]?.attributes?.subject,
                'name',
            )
            const fm =
                uniqueSub?.map((dt) => {
                    return {
                        // ...dt,
                        id: dt.id,
                        subject: toSentenceCase(dt.name),
                        score: '0',
                        grade: '0',
                    }
                }) ?? []

            // console.log({ mdata: data, fm })

            return fm
        },
    })

    ///////getMidTermResult /////////////////////////////
    const getMidTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_MIDTERM',
            studentId,
            // selectedStudent?.id,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getMidTermResult(
                      user?.id as string,
                      tagValues.term?.value,
                      tagValues?.session?.value,
                  )
                : apiServices.getStaffMidTermResult(
                      selectedStudent?.id,
                      tagValues.term?.value,
                      tagValues?.session?.value,
                  ),
        enabled: Boolean(
            (selectedStudent?.id || user?.id) &&
                tagValues?.term?.value &&
                tagValues?.session?.value,
            // &&
            // tagValues.period?.value === 'First Half',
        ),
        select: (data) => {
            if (data.data.length > 0) {
                const uniqueRes = uniqueArray(
                    data?.data[0]?.attributes?.results,
                    'subject',
                )
                const gmt =
                    uniqueRes.map((dt, i) => {
                        return {
                            id: i + 1,
                            subject: toSentenceCase(dt.subject),
                            score: dt.score,
                            grade: dt.score,
                        }
                    }) ?? []
                console.log({ mdata: data, uniqueRes })
                return {
                    ...data.data[0].attributes,
                    results2: gmt,
                }
            } else {
                const newR: Partial<GetMidTermResultD> & {
                    results2?: {
                        subject: string
                        score: string
                        id: number
                        grade: string
                    }[]
                } = {
                    results2: [],
                }
                return newR
            }
        },
    })

    ////////getEndOfTermResult ///////
    const getEndOfTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_END_OF_TERM_RESULT',
            isStudent ? user?.id : selectedStudent?.id,
            tagValues?.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getEndOfTermResults(
                      user?.id as string,
                      tagValues?.term?.value,
                      tagValues?.session?.value,
                  )
                : apiServices.getStaffEndOfTermResults(
                      selectedStudent?.id,
                      tagValues?.term?.value,
                      tagValues?.session?.value,
                  ),
        enabled: Boolean(
            (selectedStudent?.id || user?.id) &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.period?.value === 'Second Half',
        ),
        select: (data) => {
            if (data.data.length > 0) {
                const uniqueRes = uniqueArray(
                    data?.data[0]?.attributes?.results,
                    'subject',
                )
                const get =
                    uniqueRes.map((dt, i) => {
                        return {
                            id: i + 1,
                            subject: toSentenceCase(dt.subject),
                            score: dt.score,
                            grade: dt.score,
                        }
                    }) ?? []
                // console.log({ getD: data, get })
                return {
                    ...data.data[0].attributes,
                    results2: get,
                }
            } else {
                const newR: Partial<GetEndOfTermResultsD> & {
                    results2?: {
                        subject: string
                        score: string
                        id: number
                        grade: string
                    }[]
                } = {
                    results2: [],
                    school_opened: '0',
                    times_present: '0',
                    abacus: {
                        name: null,
                    },
                }
                return newR
            }
        },
    })

    //////getCummulativeScores /////////////
    const getCummulativeScores = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_CUMMULATIVE_SCORES',
            isStudent ? user?.id : selectedStudent?.id,
            tagValues?.term?.value,
            tagValues?.period?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getCummulativeScores({
                student_id: isStudent ? user?.id : selectedStudent?.id,
                term: tagValues?.term?.value,
                period: tagValues?.period?.value,
                session: tagValues?.session?.value,
            }),
        enabled: Boolean(
            (selectedStudent?.id || user?.id) &&
                tagValues?.term?.value === 'Third Term' &&
                tagValues?.session?.value &&
                tagValues?.period?.value === 'Second Half',
        ),
        select: (data) => {
            if (data.data.length > 0) {
                const uniqueRes = uniqueArray(data?.data, 'subject')
                const gcs =
                    uniqueRes.map((dt, i) => {
                        return {
                            ...dt,
                            id: i + 1,
                            subject: toSentenceCase(dt.subject),
                            Remark: toSentenceCase(dt.Remark),
                        }
                    }) ?? []
                console.log({
                    gcsData: data,
                    gcs,
                })
                return gcs
            } else {
                const newR: Partial<GetCummulativeScoreD> | never[] = []
                return newR
            }
        },
    })

    ////getYearlyClassAverage ////////
    const getYearlyClassAverage = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_YEARLY_CLASS_AVERAGE',
            isStudent ? user?.id : selectedStudent?.id,
            classN,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getYearlyClassAverage({
                student_id: isStudent ? user?.id : selectedStudent?.id,
                class_name: classN,
                session: tagValues?.session?.value,
            }),
        enabled: Boolean(
            (selectedStudent?.id || user?.id) &&
                tagValues?.term?.value === 'Third Term' &&
                tagValues?.session?.value &&
                classN,
        ),
        select: (data) => {
            console.log({ gycData: data })
            if (data) {
                const newR: GetYearlyClassAverageAPR = {
                    status: data.status,
                    'Class Average': data['Class Average'],
                    'Student Average': data['Student Average'],
                    Grade: data.Grade,
                }
                return newR
            } else {
                const newR: GetYearlyClassAverageAPR = {
                    status: 'N/A',
                    'Class Average': 0,
                    'Student Average': 0,
                    Grade: 'N/A',
                }
                return newR
            }
        },
    })

    ///// getActivities
    const getActivities = useQuery({
        ...queryOptions,
        queryKey: ['GET_ACTIVITIES_COMPUTE'],
        queryFn: () => apiServices.getActivities(),
        enabled: tagValues.period?.value === 'Second Half',
        select(data) {
            const ga = data?.data?.map((dt, i) => {
                return {
                    ...dt,
                    new_id: i + 1,
                    value: '0',
                }
            })

            // console.log({ adata: data, ga })
            return ga
        },
    })

    ///// getScoreGrading
    const getScoreGrading = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_GRADING'],
        queryFn: () => apiServices.getScoreGrading(),
        enabled:
            !user?.is_preschool && tagValues.period?.value === 'Second Half',
        select(data) {
            const gsd = data.data?.map((gs, i) => {
                return {
                    ...gs?.attributes,
                    remark: toSentenceCase(gs?.attributes?.remark),
                    new_id: i + 1,
                    id: gs.id,
                }
            })
            // console.log({ gsdData: data, gsd })
            return gsd
        },
    })

    /////releaseResult ////////
    const releaseResult = useMutation({
        mutationFn: () =>
            apiServices.releaseResult({
                period: tagValues?.period?.value,
                term: tagValues?.term?.value,
                session: tagValues?.session?.value,
                students: [
                    {
                        student_id: selectedStudent?.id,
                    },
                ],
            }),
    })

    /////withholdResult
    const withholdResult = useMutation({
        mutationFn: () =>
            apiServices.withholdResult({
                period: tagValues?.period?.value,
                term: tagValues?.term?.value,
                session: tagValues?.session?.value,
                students: [
                    {
                        student_id: selectedStudent?.id,
                    },
                ],
            }),
    })

    // console.log({ user, isAdminPrincipal, classN, tagValues })

    return {
        getClasses,
        getStudentByClassName,
        getSubjectByClass,
        getMidTermResult,
        getActivities,
        getEndOfTermResult,
        getCummulativeScores,
        getYearlyClassAverage,
        getScoreGrading,
        getResultType,
        releaseResult,
        withholdResult,
        isAdminPrincipal,
        isStudent,
        user,
    }
}
