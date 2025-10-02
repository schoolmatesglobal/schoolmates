import APIServices from '@/services/api-services'
import { useDesignation } from '@/utils/useDesignation'
import { tagValuesAtom } from './store'
import { useAtomValue } from 'jotai'
import { queryOptions } from '@/config'
import _ from 'lodash'
import { useQuery } from '@tanstack/react-query'
import { toSentenceCase, uniqueArray } from '@/utils/logics'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { OptionType } from '@/@types/common'
// import useQuery from '@/utils/hooks/useQuery'

export const useBroadSheet = () => {
    const apiServices = new APIServices()

    const { mergedClass, isAdminPrincipal, isStudent, user, isPreSchool } =
        useDesignation()

    const tagValues = useAtomValue(tagValuesAtom)

    const classN = isAdminPrincipal ? tagValues?.class?.value : mergedClass

    // get current academic period ////
    const getCurrentAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
            const res = data?.data
            console.log({ capData: data, res })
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
        queryKey: ['GET_STUDENT_BROADSHEET', classN],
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

    ////getBroadsheet
    const getBroadSheet = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_BROADSHEET',
            classN,
            tagValues?.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getBroadSheet(
                classN as string,
                tagValues?.term?.value as string,
                tagValues?.session?.value as string,
            ),
        enabled: Boolean(
            !isPreSchool &&
                classN &&
                tagValues?.term?.value &&
                tagValues?.session?.value,
        ),
        select: (data) => {
            if (data?.data?.length > 0) {
                const res = data?.data

                res.forEach((sheet) => {
                    sheet.student_fullname = sheet.student_fullname
                        .replace(/\s+/g, ' ')
                        .trim()

                    // const uniqueSheet = uniqueArray(sheet?.results, 'subject')

                    sheet?.results.sort((resultA, resultB) => {
                        const firstWordA = resultA.subject
                            .split(' ')[0]
                            .toUpperCase()
                        const firstWordB = resultB.subject
                            .split(' ')[0]
                            .toUpperCase()

                        if (firstWordA < firstWordB) {
                            return -1
                        }
                        if (firstWordA > firstWordB) {
                            return 1
                        }

                        return 0
                    })
                })

                res.sort((a, b) => {
                    const nameA = a.student_fullname.toUpperCase()
                    const nameB = b.student_fullname.toUpperCase()

                    if (nameA < nameB) {
                        return -1
                    }
                    if (nameA > nameB) {
                        return 1
                    }

                    return 0
                })

                const res2 = res.map((sr, index) => {
                    return {
                        sn: index + 1,
                        student_id: sr.student_id,
                        student_fullname: sr.student_fullname,
                        results: uniqueArray(sr.results, 'subject')?.filter(
                            (fa) => Number(fa.total_score) !== 0,
                        ),
                    }
                })

                console.log({ data, res, res2 })

                return {
                    results: res2,
                    class_name: data?.class_name,
                    teacher: data?.teacher,
                }
            } else {
                return {
                    results: [],
                    class_name: data?.class_name ?? '',
                    teacher: data?.teacher ?? '',
                }
            }
        },
    })

    ///// getScoreGrading
    const getScoreGrading = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_GRADING_BROADSHEET'],
        queryFn: () => apiServices.getScoreGrading(),
        enabled: !user?.is_preschool,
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

    // console.log({ isPreSchool })
    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
        getBroadSheet.error,
        getScoreGrading.error,
        getStudentByClassName.error,
        getClasses.error,
    ])

    return {
        getCurrentAcademicPeriod,
        getAcademicPeriod,
        isAdminPrincipal,
        isStudent,
        classN,
        getClasses,
        getBroadSheet,
        getScoreGrading,
        getStudentByClassName,
    }
}
