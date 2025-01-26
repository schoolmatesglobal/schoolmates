import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import queryKeys from '@/utils/queryKeys'
import { useQuery } from '@tanstack/react-query'

export const useCompute = () => {
    const apiServices = new APIServices()

    const user = useSessionUser((state) => state.user)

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
                        ...dt,
                        name: toSentenceCase(dt.name),
                        value: 0,
                    }
                }) ?? []

            console.log({ mdata: data, fm })

            return fm
        },
    })

    ///////getMidTermResult /////////////////////////////
    const getMidTermResult = useQuery({
        ...queryOptions,
        queryKey: [queryKeys.GET_MIDTERM],
        queryFn: () => apiServices.getMidTermResult('', '', ''),
    })

    // console.log({ classN, user })

    return {
        getStudentByClassName,
        getSubjectByClass,
    }
}
