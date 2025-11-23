import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import {
    GetCurrentAcademicPeriodD,
    GetMidTermResultD,
} from '@/services/api-types'
import { sortArray, toSentenceCase, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { scoreSettingsAtom, selectedStudentAtom, tagValuesAtom } from './store'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
// import {
//     settings,
//     settingsEnd,
// } from '../../results-settings/sheet/util/constant'
import { OptionType, ScoreSettings } from '@/@types/common'
import _ from 'lodash'
import {
    settings,
    settingsEnd,
} from '@/views/dashboard/school/academic-setup/sheet-settings/util/constant'

export const useCompute = (secondHalfType: string = 'start') => {
    const apiServices = new APIServices()

    const allSettings = secondHalfType === 'end' ? settingsEnd : settings

    // const selectedStudent = useAtomValue(selectedStudentAtom)

    // let staleTm1 = 0
    // let staleTm2 = 30 * 60 * 1000

    const {
        mergedClass: classN,
        isStudent,
        user,
        isPreSchool,
    } = useDesignation()

    // console.log({ user })

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    // const isDefaultScore = scoreSettings?.segments?.length === 2
    const isOneAssess = scoreSettings?.is_default === 1
    const isTwoAssess = scoreSettings?.assessment_type === 2
    const isThreeAssess = scoreSettings?.assessment_type === 3
    const isFourAssess = scoreSettings?.assessment_type === 4

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const sId = isStudent ? user?.id : selectedStudent?.id

    const assessment =
        tagValues?.period?.value === 'Second Half'
            ? ''
            : tagValues?.assessment?.value === 'First Assessment'
              ? 'first_assesment'
              : tagValues?.assessment?.value === 'Second Assessment'
                ? 'second_assesment'
                : tagValues?.assessment?.value === 'Third Assessment'
                  ? 'third_assesment'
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
            // !isPreSchool &&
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
        enabled: Boolean(classN && !isPreSchool),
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

            console.log({ scdata: data, fm })

            return fm
        },
    })

    ////////// getPreschoolSubjects ////////
    const getPreschoolSubjects = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_SUBJECTS_COMPUTE',
            classN,
            tagValues.period?.value,
            tagValues.term?.value,
            tagValues.session?.value,
        ],
        enabled: Boolean(
            classN &&
                isPreSchool &&
                tagValues.period?.value &&
                // tagValues.period?.value === 'First Half' &&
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
            const dt = data?.data[0]?.attributes
            const gps =
                Array.isArray(dt?.subjects) && dt?.subjects?.length > 0
                    ? dt?.subjects
                    : []
            const uniqueSub = uniqueArray(gps, 'id') ?? []
            console.log({
                dt,
                classN,
                gpsData: data,
                gps,
                tagValues,
                uniqueSub,
            })
            return uniqueSub
        },
    })

    // console.log({ classN, isPreSchool, tagValues })

    ////getPreschoolCompiledResults /////
    const getPreschoolCompiledResults = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_PRE_SCHOOL_COMPLIED_RESULTS',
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
        queryKey: ['GET_PRE_SCHOOL_ACTIVITIES'],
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
        queryKey: ['GET_PRINCIPAL_COMMENT'],
        // enabled: Boolean(isPreSchool),
        queryFn: () => apiServices.getPrincipalComments(),
        select: (data) => {
            const gpc = data?.data
            // const uniqueSub = uniqueArray(gr, 'name') ?? []
            // console.log({ gpcdata: data, gpc })
            return gpc
        },
    })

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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')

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

                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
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
                    subjects: sortedSubjects,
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
                !isOneAssess &&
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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')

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
                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')

                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
                }

                return {
                    students,
                    subjects: sortedSubjects,
                    results: finalResult,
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')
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
                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')
                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
                }
                console.log({
                    dSData: data,
                    students,
                    subjects,
                    results: finalResult,
                    sId,
                    user,
                    selectedStudent,
                })
                return {
                    students,
                    subjects: sortedSubjects,
                    results: finalResult,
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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')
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
                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')
                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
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
                return {
                    students,
                    subjects: sortedSubjects,
                    results: finalResult,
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    //// getDynamicFourthAssessResult /////
    const getDynamicFourthAssessResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_FOURTH_ASSESS_RESULT_2',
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
                tagValues?.session?.value &&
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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')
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
                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')
                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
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
                return {
                    students,
                    subjects: sortedSubjects,
                    results: finalResult,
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
        },
    })

    ///////getDynamicEndTerm /////
    const getDynamicEndTermResult = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_DYNAMIC_END_TERM_RESULT_2',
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

                const sortedSubjects = subjects
                // const sortedSubjects = _?.sortBy(subjects, 'subject')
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
                const sortedResults = results
                // const sortedResults = _?.sortBy(results, 'subject')
                const finalResult = {
                    ...data?.data?.results[0]?.attributes,
                    results2: sortedResults,
                }
                console.log({
                    dETData: data,
                    students,
                    subjects,
                    results: finalResult,
                    sId,
                    user,
                    selectedStudent,
                })
                return {
                    students,
                    subjects: sortedSubjects,
                    results: finalResult,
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
                return { students: [], subjects: [], results: newR }
            }

            // return data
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

            // console.log({
            //     gskData: data,
            //     // filteredSkills,
            //     gsk,
            //     sorted,
            // })

            return {
                filteredSkills,
                skillsList: sorted,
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

    ////Add preschool result ////
    const addPreschoolResult = useMutation({
        mutationFn: apiServices.postPreSchoolResult,
    })

    // console.log({ isStudent })

    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
        addMidTermResult.error,
        addEndOfTermResult.error,
        releaseResult.error,
        addPreschoolResult.error,
        withholdResult.error,
        getScoreSettings.error,
        getStudentByClassName.error,
        getSubjectByClass.error,
        getActivities.error,
        getReports.error,
        getSheetSettings.error,
        getPreschoolSubjects.error,
        getPreschoolCompiledResults.error,
        getDynamicMidTermResult.error,
        getDynamicFirstAssessResult.error,
        getDynamicSecondAssessResult.error,
        getDynamicThirdAssessResult.error,
        getDynamicFourthAssessResult.error,
        getDynamicEndTermResult.error,
        getPreExtraCurricular.error,
        getPrincipalComments.error,
    ])

    return {
        getScoreSettings,
        getCurrentAcademicPeriod,
        getAcademicPeriod,
        getSheetSettings,
        getStudentByClassName,
        getSubjectByClass,
        // preschool
        getPreschoolSubjects,
        getPreschoolCompiledResults,
        getPreExtraCurricular,
        addPreschoolResult,
        //
        getPrincipalComments,
        getDynamicMidTermResult,
        getDynamicFirstAssessResult,
        getDynamicSecondAssessResult,
        getDynamicThirdAssessResult,
        getDynamicFourthAssessResult,
        getActivities,
        getDynamicEndTermResult,
        getReports,
        addEndOfTermResult,
        addMidTermResult,
        releaseResult,
        withholdResult,
        user,
    }
}
