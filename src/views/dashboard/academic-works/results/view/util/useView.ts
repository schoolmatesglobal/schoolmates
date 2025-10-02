import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import {
    GetCummulativeScoreD,
    GetCurrentAcademicPeriodD,
    GetMidTermResultD,
    GetYearlyClassAverageAPR,
} from '@/services/api-types'
import _ from 'lodash'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, toSentenceCase, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { scoreSettingsAtom, selectedStudentAtom, tagValuesAtom } from './store'
// import {
//     settings,
//     settingsEnd,
// } from '../../results-settings/sheet/util/constant'
import { OptionType, ScoreSettings } from '@/@types/common'
import {
    settings,
    settingsEnd,
} from '@/views/dashboard/school/academic-setup/sheet-settings/util/constant'

export const useView = (secondHalfType: string = 'start') => {
    const apiServices = new APIServices()

    const allSettings = secondHalfType === 'end' ? settingsEnd : settings

    const { mergedClass, isAdminPrincipal, isStudent, user, isPreSchool } =
        useDesignation()

    // function convertToNumberArray(input: string): number[] {
    //     return input
    //         .split('-') // Split by dash
    //         .map((s) => s.trim()) // Remove surrounding spaces
    //         .map(Number) // Convert to numbers
    //         .filter((n) => !isNaN(n)) // Filter out any invalid numbers
    // }

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    // const user = useSessionUser((state) => state.user)

    // const isDefaultScore = scoreSettings?.is_default === 1
    const isOneAssess = scoreSettings?.is_default === 1
    const isTwoAssess = scoreSettings?.assessment_type === 2
    const isThreeAssess = scoreSettings?.assessment_type === 3
    const isFourAssess = scoreSettings?.assessment_type === 4
    // const isDefaultScore = scoreSettings?.segments?.length === 2

    // console.log({ user, isOneAssess, isTwoAssess, isThreeAssess })

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const sId = isStudent ? user?.id : selectedStudent?.id

    const classN = isAdminPrincipal ? tagValues?.class?.value : mergedClass

    const assessment =
        tagValues?.period?.value === 'Second Half'
            ? 'endterm'
            : tagValues?.assessment?.value === 'First Assessment'
              ? 'first_assesment'
              : tagValues?.assessment?.value === 'Second Assessment'
                ? 'second_assesment'
                : tagValues?.assessment?.value === 'Third Assessment'
                  ? 'third_assesment'
                  : tagValues?.assessment?.value === 'Fourth Assessment'
                    ? 'fourth_assesment'
                    : 'midterm'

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

    // console.log({ assessment })
    ////// get score settings ////
    const getScoreSettings = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_SETTINGS'],
        queryFn: () =>
            apiServices.getScoreSettings(
                user?.sch_id as string,
                user?.campus as string,
            ),
        enabled: Boolean(!isPreSchool && user?.sch_id),
        select: (data) => {
            const ktd = data?.data

            const res: ScoreSettings = {
                id: ktd?.score_option?.id ?? 1,
                assessment_type: ktd?.score_option?.assessment_type ?? 1,
                is_default: ktd?.score_option?.is_default ?? 0,
                label: ktd?.value ?? '40-60',
                segments: ktd?.value?.split('-')?.map(Number) ?? [40, 60],
            }
            // console.log({ kkkData: data, res })

            return res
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
        enabled: Boolean(
            !isPreSchool &&
                user?.sch_id &&
                user?.campus &&
                tagValues?.period?.value === 'Second Half',
        ),
        select: (data) => {
            const dt = data?.data?.sheet_sections
            const newData = allSettings.map((s) => {
                return {
                    ...s,
                    value: dt?.some((dt) => dt?.id === s?.id) ? '1' : '0',
                }
            })
            // console.log({ kData: data, dt, allSettings, newData })
            return newData ?? []
        },
    })

    ////getResultType
    // const getResultType = useQuery({
    //     ...queryOptions,
    //     queryKey: ['GET_RESULT_TYPE_VIEW'],
    //     queryFn: () => apiServices.getResultType(),
    //     select: (data) => {
    //         const gr = data?.data

    //         // console.log({ grdata: data, gr })
    //         return gr
    //     },
    // })

    // const studentId = isStudent ? user?.id : selectedStudent?.id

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
                        value: gc.attributes.class_name,
                        label: gc.attributes.class_name,
                    }
                }) ?? []
            // console.log({ gc: data, gac })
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

            // console.log({ fm, sdata: data })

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

    ////////// getPreschoolSubjects ////////
    const getPreschoolSubjects = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_SUBJECTS_VIEW',
            classN,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues.session?.value,
        ],
        enabled: Boolean(
            classN &&
                isPreSchool &&
                tagValues.period?.value &&
                tagValues.term?.value &&
                tagValues.session?.value,
        ),
        queryFn: () =>
            apiServices.getPreSchoolSubjectsByClass(
                tagValues.period?.value as string,
                tagValues.term?.value as string,
                tagValues.session?.value as string,
                classN as string,
            ),
        select: (data) => {
            const gps = data?.data[0]?.attributes?.subjects
            const uniqueSub = uniqueArray(gps, 'name') ?? []
            // console.log({ gpsData: data, gps, tagValues, uniqueSub })
            return uniqueSub
        },
    })

    ////getPreschoolCompiledResults /////
    const getPreschoolCompiledResults = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_COMPLIED_RESULTS_VIEW',
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues.session?.value,
            sId,
        ],
        enabled: Boolean(
            isPreSchool &&
                tagValues.period?.value &&
                tagValues.term?.value &&
                tagValues.session?.value &&
                sId,
        ),
        queryFn: () =>
            apiServices.getPreSchoolResults(
                sId as string,
                tagValues.period?.value as string,
                tagValues.term?.value as string,
                tagValues.session?.value as string,
            ),
        select: (data) => {
            const gcr = data?.data[0]?.attributes
            // console.log({ gcrdata: data, gcr, sId })
            return gcr
        },
    })

    ////getPreschool Activities ///////
    const getPreExtraCurricular = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRE_SCHOOL_ACTIVITIES_VIEW'],
        enabled: Boolean(isPreSchool),
        queryFn: () => apiServices.getPreExtraCurricular(),
        select: (data) => {
            const gr = data?.data
            const uniqueSub = uniqueArray(gr, 'name') ?? []
            // console.log({ eprdata: data, gr })
            return uniqueSub
        },
    })

    /////getPrincipalComment ////
    const getPrincipalComments = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRINCIPAL_COMMENT_VIEW'],
        // enabled: Boolean(isPreSchool),
        queryFn: () => apiServices.getPrincipalComments(),
        select: (data) => {
            const gpc = data?.data
            // const uniqueSub = uniqueArray(gr, 'name') ?? []
            // console.log({ gpcdata: data, gpc })
            return gpc
        },
    })

    ////// getDynamicMidTermResult2 for 1st half ////////
    const getDynamicMidTermResult2 = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_MIDTERM_RESULT_FIRST',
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
                tagValues?.period?.value &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                isOneAssess &&
                tagValues.period?.value === 'First Half',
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
                // console.log({
                //     dMData: data,
                //     students,
                //     subjects,
                //     results: finalResult,
                //     sId,
                //     user,
                //     selectedStudent,
                //     grading,
                // })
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
        },
    })

    //// getDynamicFirstAssessResult for 1st Half //////
    const getDynamicFirstAssessResult2 = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_FIRST_ASSESS_RESULT_FIRST',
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
                tagValues?.period?.value &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                !isOneAssess &&
                tagValues?.period?.value === 'First Half',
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

    //// getDynamicSecondAssessResult for 1st half //////
    const getDynamicSecondAssessResult2 = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_SECOND_ASSESS_RESULT_FIRST',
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
                tagValues?.period?.value &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                (isTwoAssess || isThreeAssess || isFourAssess) &&
                tagValues.period?.value === 'First Half',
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

    //// getDynamicThirdAssessResult for 1st half //////
    const getDynamicThirdAssessResult2 = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_THIRD_ASSESS_RESULT_FIRST',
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
                tagValues?.period?.value &&
                tagValues?.session?.value &&
                (isThreeAssess || isFourAssess) &&
                tagValues.period?.value === 'First Half',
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

    //// getDynamicFouthAssessResult for 1st half //////
    const getDynamicFourthAssessResult2 = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_FOURTH_ASSESS_RESULT_FIRST',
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
                      'fourth_assesment',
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
                      'fourth_assesment',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.period?.value &&
                tagValues?.session?.value &&
                isFourAssess &&
                tagValues.period?.value === 'First Half',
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
                //     dFTData: data,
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

    ///////getDynamicEndTerm /////
    const getDynamicEndTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_END_TERM_RESULT',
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
                      'endterm',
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
                      'endterm',
                      '',
                  ),
        enabled: Boolean(
            !isPreSchool &&
                sId &&
                tagValues?.term?.value &&
                tagValues?.session?.value &&
                tagValues?.session?.value &&
                tagValues.period?.value === 'Second Half',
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

                const first_assesment =
                    Array.isArray(data?.data?.first_assesment) &&
                    data?.data?.first_assesment?.length > 0
                        ? uniqueArray(
                              data?.data?.first_assesment[0]?.attributes
                                  ?.results,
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

                const second_assesment =
                    Array.isArray(data?.data?.second_assesment) &&
                    data?.data?.second_assesment?.length > 0
                        ? uniqueArray(
                              data?.data?.second_assesment[0]?.attributes
                                  ?.results,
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

                const third_assesment =
                    Array.isArray(data?.data?.third_assesment) &&
                    data?.data?.third_assesment?.length > 0
                        ? uniqueArray(
                              data?.data?.third_assesment[0]?.attributes
                                  ?.results,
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
                const fourth_assesment =
                    Array.isArray(data?.data?.fourth_assesment) &&
                    data?.data?.fourth_assesment?.length > 0
                        ? uniqueArray(
                              data?.data?.fourth_assesment[0]?.attributes
                                  ?.results,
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
                const midterm =
                    Array.isArray(data?.data?.midterm) &&
                    data?.data?.midterm?.length > 0
                        ? uniqueArray(
                              data?.data?.midterm[0]?.attributes?.results,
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

                const results =
                    Array.isArray(data?.data?.results) &&
                    data?.data?.results?.length > 0
                        ? uniqueArray(
                              data?.data?.results[0]?.attributes?.results,
                              'subject',
                          )?.map((st, i) => {
                              return {
                                  id: i + 1,
                                  subject: toSentenceCase(st?.subject),
                                  score: st?.score,
                                  grade: st?.score,
                                  subject_average: st?.subject_average,
                                  subject_position: st?.subject_position,
                              }
                          })
                        : []

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: results,
                    first_assesment: data?.data?.first_assesment
                        ? {
                              ...data?.data?.first_assesment[0]?.attributes,
                              results2: first_assesment,
                          }
                        : {},
                    second_assesment: data?.data?.second_assesment
                        ? {
                              ...data?.data?.second_assesment[0]?.attributes,
                              results2: second_assesment,
                          }
                        : {},
                    third_assesment: data?.data?.third_assesment
                        ? {
                              ...data?.data?.third_assesment[0]?.attributes,
                              results2: third_assesment,
                          }
                        : {},
                    fourth_assesment: data?.data?.fourth_assesment
                        ? {
                              ...data?.data?.fourth_assesment[0]?.attributes,
                              results2: fourth_assesment,
                          }
                        : {},
                    midterm: data?.data?.midterm
                        ? {
                              ...data?.data?.midterm[0]?.attributes,
                              results2: midterm,
                          }
                        : {},
                }
                // console.log({
                //     dETData: data,
                //     students,
                //     subjects,
                //     results: finalResult,
                //     sId,
                //     user,
                //     selectedStudent,
                // })
                return { students, subjects, results: finalResult }
            } else {
                type ResultEntry = {
                    subject: string
                    score: string
                    id: number
                    grade: string
                }

                type Assessment = Partial<GetMidTermResultD> & {
                    results2?: ResultEntry[]
                }

                const newR: Partial<GetMidTermResultD> & {
                    results2?: ResultEntry[]
                    first_assessment?: Assessment
                    second_assessment?: Assessment
                    third_assessment?: Assessment
                    midterm?: Assessment
                } = {
                    results2: [],
                    first_assessment: { results2: [] },
                    second_assessment: { results2: [] },
                    third_assessment: { results2: [] },
                    midterm: { results2: [] },
                }
                return { students: [], subjects: [], results: newR }
            }

            // return data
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
                            // 'Average Score': dt['Average Score']?.toFixed(1),
                        }
                    }) ?? []
                // console.log({
                //     gcsData: data,
                //     gcs,
                // })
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
            // console.log({ gycData: data })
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
    const getGradePoint = useQuery({
        ...queryOptions,
        queryKey: ['GET_GRADE_POINT'],
        queryFn: () => apiServices.getGradePoints(),
        enabled: !user?.is_preschool,
        select(data) {
            const gpd = data.data?.map((gs) => {
                return {
                    ...gs,
                    remark: toSentenceCase(gs?.remark),
                }
            })

            const sorted = sortArray(gpd, 'max_mark', 'desc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            // const filteredGrade = (id?: string) => {
            //     return gpd?.find((g) => Number(g.id) === Number(id))
            // }
            // console.log({
            //     gpdData: data,
            //     gpd,
            //     sorted,
            // })

            return sorted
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
                result_type: assessment,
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
                result_type: assessment,
                students: [
                    {
                        student_id: selectedStudent?.id,
                    },
                ],
            }),
    })

    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
        releaseResult.error,
        withholdResult.error,
        getClasses.error,
        getScoreSettings.error,
        getStudentByClassName.error,
        getSubjectByClass.error,
        getActivities.error,
        getCummulativeScores.error,
        getYearlyClassAverage.error,
        getScoreGrading.error,
        getGradePoint.error,
        getSheetSettings.error,
        getDynamicMidTermResult2.error,
        getDynamicFirstAssessResult2.error,
        getDynamicSecondAssessResult2.error,
        getDynamicThirdAssessResult2.error,
        getDynamicFourthAssessResult2.error,
        getDynamicEndTermResult.error,
        getPreschoolSubjects.error,
        getPreschoolCompiledResults.error,
        getPreExtraCurricular.error,
        getPrincipalComments.error,
        getPreschoolClasses.error,
    ])

    // console.log({ user, isAdminPrincipal, classN, tagValues })

    return {
        getClasses,

        getCurrentAcademicPeriod,
        getAcademicPeriod,
        getSheetSettings,
        getScoreSettings,
        getStudentByClassName,
        getSubjectByClass,

        // preschool//
        getPreschoolClasses,
        getPreschoolSubjects,
        getPreschoolCompiledResults,
        getPreExtraCurricular,
        getPrincipalComments,
        //
        // getDynamicMidTermResult,
        getDynamicMidTermResult2,

        // getDynamicFirstAssessResult,
        getDynamicFirstAssessResult2,

        // getDynamicSecondAssessResult,
        getDynamicSecondAssessResult2,

        // getDynamicThirdAssessResult,
        getDynamicThirdAssessResult2,

        getDynamicFourthAssessResult2,

        getActivities,
        getDynamicEndTermResult,

        getCummulativeScores,
        getYearlyClassAverage,
        getScoreGrading,
        getGradePoint,
        releaseResult,
        withholdResult,
        isAdminPrincipal,
        isStudent,
        user,
    }
}
