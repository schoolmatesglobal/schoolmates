import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetMidTermResultD } from '@/services/api-types'
import { sortArray, toSentenceCase, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { scoreSettingsAtom, selectedStudentAtom, tagValuesAtom } from './store'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { settings, settingsEnd } from '../../results-settings/sheet/util/constant'

export const useCompute = (secondHalfType: string = 'start') => {
    const apiServices = new APIServices()

    const allSettings = secondHalfType === 'end' ? settingsEnd : settings

    // let staleTm1 = 0
    // let staleTm2 = 30 * 60 * 1000

    const {
        mergedClass: classN,
        isStudent,
        user,
        isPreSchool,
    } = useDesignation()

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const isDefaultScore = scoreSettings?.segments?.length === 2

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    ////// get score settings ////
    const getScoreSettings = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_SETTINGS'],
        queryFn: () =>
            apiServices.getScoreSettings(
                user?.sch_id as string,
                user?.campus as string,
            ),
        enabled: Boolean(!isPreSchool),
        select: (data) => {
            // const gss = data?.data?.map((gs) => {
            //     return {
            //         ...gs,
            //         segment: JSON.parse(gs?.segments as string) ?? ['40', '60'],
            //     }
            // })

            const gss = {
                ...data?.data,
                segments: JSON.parse(data?.data?.segments as string) ?? [
                    '40',
                    '60',
                ],
            }

            // console.log({ kkkData: data, gss })

            return (
                gss ?? {
                    id: null,
                    label: null,
                    is_default: null,
                    segments: ['40', '60'],
                }
            )
        },
    })

     ////getSheetSettings ///
        const getSheetSettings = useQuery({
            ...queryOptions,
            queryKey: [
                'GET_SHEET_SETTINGS',
                user?.sch_id,
                user?.campus,
                tagValues?.term?.value,
                tagValues?.period?.value,
            ],
            queryFn: () =>
                apiServices.getSheetSettings(
                    user?.sch_id as string,
                    user?.campus as string,
                    tagValues?.term?.value as string,
                    tagValues?.period?.value as string,
                ),
            enabled: Boolean(!isPreSchool && user?.sch_id && user?.campus),
            select: (data) => {
                const dt = data?.data?.sheet_sections
                const newData = allSettings.map((s) => {
                    return {
                        ...s,
                        value: dt?.some(
                            (dt) =>
                                dt?.id ===
                                s?.id,
                        )
                            ? '1'
                            : '0',
                    }
                })
                console.log({ kData: data, dt, allSettings, newData })
                return newData ?? []
            },
        })

    ///// getPreschoolSubjects
    // const getPreschoolSubjects = useQuery({
    //     ...queryOptions,
    //     queryKey: ['GET_PRE_SCHOOL_SUBJECTS_COMPUTE'],
    //     enabled: Boolean(isPreSchool),
    //     queryFn: () =>
    //         apiServices.getPreSchoolSubjectsByClass(
    //             tagValues.period?.value as string,
    //             tagValues.term?.value as string,
    //             tagValues.session?.value as string,
    //             classN as string,
    //         ),

    //     select: (data) => {
    //         const gr = data?.data
    //         console.log({ grdata: data, gr })
    //         return gr
    //     },
    // })

    ////getResultType
    const getResultType = useQuery({
        ...queryOptions,
        queryKey: ['GET_RESULT_TYPE_COMPUTE'],
        queryFn: () => apiServices.getResultType(),
        select: (data) => {
            const gr = data?.data
            // console.log({ grdata: data, gr })
            return gr
        },
    })

    /////// getStudentByClassName/////////////
    const getStudentByClassName = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENT_BY_CLASS_COMPUTE', classN],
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

            // console.log({ fm, sdata: data })

            return fm
        },
    })

    /////////////// getSubjectByClass  /////////////
    const getSubjectByClass = useQuery({
        ...queryOptions,
        queryKey: ['GET_SUBJECTS_BY_CLASS_COMPUTE', classN],
        queryFn: () => apiServices.getSubjectByClass(classN),
        enabled: Boolean(classN) && !isPreSchool,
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
            selectedStudent?.id,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getMidTermResult(
                      selectedStudent?.id,
                      tagValues.term?.value,
                      tagValues?.session?.value,
                  )
                : apiServices.getStaffMidTermResult(
                      selectedStudent?.id,
                      tagValues.term?.value,
                      tagValues?.session?.value,
                  ),
        enabled: Boolean(
            !isPreSchool &&
                selectedStudent?.id &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues.period?.value === 'First Half' &&
                isDefaultScore,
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
                // console.log({ mdata: data, uniqueRes })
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

    const sId = selectedStudent?.id || user?.id

    ////// getDynamicResult ////////
    const getDynamicMidTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_MIDTERM_RESULT_2',
            user?.sch_id,
            sId,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'midterm',
                      'released',
                  )
                : apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'midterm',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.session?.value &&
                isDefaultScore,
            // &&
            // tagValues.period?.value === 'First Half',
        ),
        select: (data) => {
            if (data.data) {
                const students =
                    Array.isArray(data?.data?.students) &&
                    data?.data?.students?.length > 0
                        ? data?.data?.students?.map((st, i) => {
                              return {
                                  ...st.attributes,
                                  new_id: i + 1,
                                  id: st.id,
                              }
                          })
                        : []
                const subjects =
                    Array.isArray(data?.data?.subjects) &&
                    data?.data?.subjects?.length > 0
                        ? uniqueArray(
                              data?.data?.subjects[0]?.attributes?.subject,
                              'name',
                          )?.map((dt) => {
                              return {
                                  id: dt.id,
                                  subject: toSentenceCase(dt.name),
                                  score: '0',
                                  grade: '0',
                              }
                          })
                        : []

                const results =
                    Array.isArray(data?.data?.results) &&
                    data?.data?.results?.length > 0
                        ? uniqueArray(
                              data?.data?.results[0]?.attributes?.results,
                              'subject',
                          )?.map((st, i) => {
                              return {
                                  id: i + 1,
                                  subject: toSentenceCase(st.subject),
                                  score: st.score,
                                  grade: st.score,
                              }
                          })
                        : []

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: results,
                }

                const grading =
                    Array.isArray(data?.data?.grading) &&
                    data?.data?.grading?.length > 0
                        ? data?.data?.grading?.map((gr, i) => {
                              return {
                                  ...gr.attributes,
                                  remark: toSentenceCase(gr.attributes.remark),
                                  new_id: i + 1,
                                  id: gr.id,
                              }
                          })
                        : []
                console.log({
                    dMData: data,
                    students,
                    subjects,
                    results: finalResult,
                    sId,
                    user,
                    selectedStudent,
                    grading,
                })
                return { students, subjects, results: finalResult, grading }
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    //////getFirstAssessmentResult ///////
    const getFirstAssessmentResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_FIRST_ASSESSMENT',
            selectedStudent?.id,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getFirstAssessment(
                selectedStudent?.id as string,
                tagValues.term?.value as string,
                tagValues?.session?.value as string,
            ),
        enabled: Boolean(
            !isPreSchool &&
                selectedStudent?.id &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues.period?.value === 'First Half' &&
                tagValues.assessment?.value === 'First Assessment' &&
                !isDefaultScore,
        ),
        select: (data) => {
            // console.log({ ssdata: data })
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

    //// getDynamicFirstAssessResult //////
    const getDynamicFirstAssessResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_FIRST_ASSESS_RESULT_2',
            user?.sch_id,
            sId,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'first_assesment',
                      'released',
                  )
                : apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'first_assesment',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.session?.value &&
                !isDefaultScore,
            // &&
            // tagValues.period?.value === 'First Half',
        ),
        select: (data) => {
            if (data.data) {
                const students =
                    Array.isArray(data?.data?.students) &&
                    data?.data?.students?.length > 0
                        ? data?.data?.students?.map((st, i) => {
                              return {
                                  ...st.attributes,
                                  new_id: i + 1,
                                  id: st.id,
                              }
                          })
                        : []
                const subjects =
                    Array.isArray(data?.data?.subjects) &&
                    data?.data?.subjects?.length > 0
                        ? uniqueArray(
                              data?.data?.subjects[0]?.attributes?.subject,
                              'name',
                          )?.map((dt) => {
                              return {
                                  id: dt.id,
                                  subject: toSentenceCase(dt.name),
                                  score: '0',
                                  grade: '0',
                              }
                          })
                        : []

                const results =
                    Array.isArray(data?.data?.results) &&
                    data?.data?.results?.length > 0
                        ? uniqueArray(
                              data?.data?.results[0]?.attributes?.results,
                              'subject',
                          )?.map((st, i) => {
                              return {
                                  id: i + 1,
                                  subject: toSentenceCase(st.subject),
                                  score: st.score,
                                  grade: st.score,
                              }
                          })
                        : []

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: results,
                }
                // console.log({
                //     dFData: data,
                //     students,
                //     subjects,
                //     results: finalResult,
                //     sId,
                //     user,
                //     selectedStudent,
                // })
                return { students, subjects, results: finalResult }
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    //////getSecondAssessmentResult /////
    const getSecondAssessmentResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_SECOND_ASSESSMENT',
            selectedStudent?.id,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getSecondAssessment(
                selectedStudent?.id as string,
                tagValues.term?.value as string,
                tagValues?.session?.value as string,
            ),
        enabled: Boolean(
            !isPreSchool &&
                selectedStudent?.id &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues.period?.value === 'First Half' &&
                tagValues.assessment?.value === 'Second Assessment' &&
                !isDefaultScore,
        ),
        select: (data) => {
            // console.log({ ssdata: data })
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

    //// getDynamicSecondAssessResult //////
    const getDynamicSecondAssessResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_SECOND_ASSESS_RESULT_2',
            user?.sch_id,
            sId,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'second_assesment',
                      'released',
                  )
                : apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'second_assesment',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.session?.value &&
                !isDefaultScore,
            // &&
            // tagValues.period?.value === 'First Half',
        ),
        select: (data) => {
            if (data.data) {
                const students =
                    Array.isArray(data?.data?.students) &&
                    data?.data?.students?.length > 0
                        ? data?.data?.students?.map((st, i) => {
                              return {
                                  ...st.attributes,
                                  new_id: i + 1,
                                  id: st.id,
                              }
                          })
                        : []
                const subjects =
                    Array.isArray(data?.data?.subjects) &&
                    data?.data?.subjects?.length > 0
                        ? uniqueArray(
                              data?.data?.subjects[0]?.attributes?.subject,
                              'name',
                          )?.map((dt) => {
                              return {
                                  id: dt.id,
                                  subject: toSentenceCase(dt.name),
                                  score: '0',
                                  grade: '0',
                              }
                          })
                        : []

                const results =
                    Array.isArray(data?.data?.results) &&
                    data?.data?.results?.length > 0
                        ? uniqueArray(
                              data?.data?.results[0]?.attributes?.results,
                              'subject',
                          )?.map((st, i) => {
                              return {
                                  id: i + 1,
                                  subject: toSentenceCase(st.subject),
                                  score: st.score,
                                  grade: st.score,
                              }
                          })
                        : []

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: results,
                }
                // console.log({
                //     dSData: data,
                //     students,
                //     subjects,
                //     results: finalResult,
                //     sId,
                //     user,
                //     selectedStudent,
                // })
                return { students, subjects, results: finalResult }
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    //// getDynamicThirdAssessResult //////
    const getDynamicThirdAssessResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_THIRD_ASSESS_RESULT_2',
            user?.sch_id,
            sId,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'third_assesment',
                      'released',
                  )
                : apiServices.getDynamicResult(
                      user?.sch_id as string,
                      user?.campus as string,
                      sId as string,
                      tagValues?.period?.value as string,
                      tagValues?.term?.value as string,
                      tagValues?.session?.value as string,
                      classN as string,
                      'third_assesment',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.session?.value &&
                !isDefaultScore,
            // &&
            // tagValues.period?.value === 'First Half',
        ),
        select: (data) => {
            if (data.data) {
                const students =
                    Array.isArray(data?.data?.students) &&
                    data?.data?.students?.length > 0
                        ? data?.data?.students?.map((st, i) => {
                              return {
                                  ...st.attributes,
                                  new_id: i + 1,
                                  id: st.id,
                              }
                          })
                        : []
                const subjects =
                    Array.isArray(data?.data?.subjects) &&
                    data?.data?.subjects?.length > 0
                        ? uniqueArray(
                              data?.data?.subjects[0]?.attributes?.subject,
                              'name',
                          )?.map((dt) => {
                              return {
                                  id: dt.id,
                                  subject: toSentenceCase(dt.name),
                                  score: '0',
                                  grade: '0',
                              }
                          })
                        : []

                const results =
                    Array.isArray(data?.data?.results) &&
                    data?.data?.results?.length > 0
                        ? uniqueArray(
                              data?.data?.results[0]?.attributes?.results,
                              'subject',
                          )?.map((st, i) => {
                              return {
                                  id: i + 1,
                                  subject: toSentenceCase(st.subject),
                                  score: st.score,
                                  grade: st.score,
                              }
                          })
                        : []

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: results,
                }
                // console.log({
                //     dTData: data,
                //     students,
                //     subjects,
                //     results: finalResult,
                //     sId,
                //     user,
                //     selectedStudent,
                // })
                return { students, subjects, results: finalResult }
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    ////////getEndOfTermResult ///////
    const getEndOfTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_END_OF_TERM_RESULT',
            selectedStudent?.id,
            tagValues?.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            isStudent
                ? apiServices.getEndOfTermResults(
                      selectedStudent?.id,
                      tagValues?.term?.value,
                      tagValues?.session?.value,
                  )
                : apiServices.getStaffEndOfTermResults(
                      selectedStudent?.id,
                      tagValues?.term?.value,
                      tagValues?.session?.value,
                  ),
        enabled: Boolean(
            !isPreSchool &&
                selectedStudent?.id &&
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
                    uniqueRes?.map((dt, i) => {
                        return {
                            id: i + 1,
                            subject: toSentenceCase(dt.subject),
                            score: dt.score,
                            grade: dt.score,
                        }
                    }) ?? []
                const newPP =
                    data.data[0].attributes?.psychomotor_performance?.map(
                        (ps) => {
                            return {
                                ...ps,
                                score: {
                                    value: ps.score,
                                    label: ps.score,
                                },
                            }
                        },
                    )
                const newPR = data.data[0].attributes?.pupil_report?.map(
                    (ps) => {
                        return {
                            ...ps,
                            score: {
                                value: ps.score,
                                label: ps.score,
                            },
                        }
                    },
                )
                console.log({ getD: data, get })
                return {
                    ...data.data[0].attributes,
                    psychomotor_performance: newPP,
                    pupil_report: newPR,
                    results2: get,
                }
            } else {
                return {
                    results2: [],
                    teacher_comment: '',
                    hos_comment: '',
                    status: '',
                    school_opened: '0',
                    times_present: '0',
                    abacus: {
                        name: null,
                    },
                    extra_curricular_activities: [],
                }
            }
        },
    })

    /// getReports
    const getReports = useQuery({
        ...queryOptions,
        queryKey: ['GET_RESULT_REPORTS'],
        queryFn: () => apiServices.getReports(),
        enabled: tagValues.period?.value === 'Second Half',
        // enabled: tagValues.period?.value === 'Second Half',
        select(data) {
            const gsk = data.data?.map((gs) => {
                return {
                    report_type: gs?.attributes?.report_type,
                    attribute: gs?.attributes?.attribute,
                    id: String(gs.id),
                }
            })
            const sorted = sortArray(gsk, 'id', 'asc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            const filteredSkills = (id?: string) => {
                return gsk?.find((g) => g.id === id)
            }

            console.log({
                gskData: data,
                // filteredSkills,
                gsk,
                sorted,
            })

            return {
                filteredSkills,
                skillsList: sorted,
            }
        },
    })

    /////addMidTermResult ////////////////////////////
    const addMidTermResult = useMutation({
        mutationFn: apiServices.addMidTermResult,
    })

    ///////addEndOfTermResult ///////////////////////
    const addEndOfTermResult = useMutation({
        mutationFn: apiServices.addEndOfTermResult,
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

    // console.log({ isStudent })

    useAutoSignOutOn401([
        getScoreSettings.error,
        getStudentByClassName.error,
        getSubjectByClass.error,
        getMidTermResult.error,
        getFirstAssessmentResult.error,
        getSecondAssessmentResult.error,
        getActivities.error,
        getEndOfTermResult.error,
        getResultType.error,
        getReports.error,
    ])

    return {
        getScoreSettings,
        getSheetSettings,
        getStudentByClassName,
        getSubjectByClass,
        getMidTermResult,
        getDynamicMidTermResult,
        getFirstAssessmentResult,
        getDynamicFirstAssessResult,
        getSecondAssessmentResult,
        getDynamicSecondAssessResult,
        getDynamicThirdAssessResult,
        getActivities,
        getEndOfTermResult,
        getResultType,
        getReports,
        addEndOfTermResult,
        addMidTermResult,
        releaseResult,
        withholdResult,
        user,
    }
}
