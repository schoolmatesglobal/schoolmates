import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import queryKeys from '@/utils/queryKeys'
import { useMutation, useQuery } from '@tanstack/react-query'
import { selectedStudentAtom, tagValuesAtom } from './store'
import { useAtomValue } from 'jotai'
import { Button, Dialog, Notification, toast } from '@/components/ui'

export const useCompute = () => {
    const apiServices = new APIServices()

    let staleTm1 = 0
    let staleTm2 = 30 * 60 * 1000

    const user = useSessionUser((state) => state.user)

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const classN = user?.class_assigned ? user?.class_assigned : user.class

    /////// getStudentByClassName/////////////
    const getStudentByClassName = useQuery({
        ...queryOptions,
        queryKey: [queryKeys.GET_STUDENT_BY_CLASS, classN],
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
        queryKey: [queryKeys.GET_SUBJECTS_BY_CLASS, classN],
        queryFn: () => apiServices.getSubjectByClass(classN),
        enabled: Boolean(classN),
        select(data) {
            const fm =
                data?.data[0]?.attributes?.subject?.map((dt) => {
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
        // retryOnMount: true,
        queryKey: [
            queryKeys.GET_MIDTERM,
            selectedStudent?.id,
            tagValues.term?.value,
            tagValues?.session?.value,
        ],
        queryFn: () =>
            apiServices.getMidTermResult(
                selectedStudent?.id,
                tagValues.term?.value,
                tagValues?.session?.value,
            ),
        enabled: Boolean(
            selectedStudent?.id &&
                tagValues?.term?.value &&
                tagValues?.session?.value,
        ),
        staleTime: 30 * 60 * 1000,
        select(data) {
            if (data.data.length > 0) {
                const gmt =
                    data.data[0].attributes.results.map((dt, i) => {
                        return {
                            id: i + 1,
                            subject: toSentenceCase(dt.subject),
                            score: dt.score,
                            grade: dt.score,
                        }
                    }) ?? []
                console.log({ gmtD: data, gmt })
                return {
                    ...data.data[0].attributes,
                    results2: gmt,
                }
            } else {
                return {
                    results2: [],
                    teacher_comment: '',
                    status: '',
                }
            }
        },
    })

    /////addMidTermResult ////////////////////////////
    const addMidTermResult = useMutation({
        mutationFn: apiServices.addMidTermResult,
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

    // console.log({ selectedStudent, tagValues })

    return {
        getStudentByClassName,
        getSubjectByClass,
        getMidTermResult,
        addMidTermResult,
        releaseResult,
        withholdResult,
    }
}
