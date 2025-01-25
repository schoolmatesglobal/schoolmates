import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetSubjectByClassAPR, GetSubjectByClassD } from '@/services/api-types'
import { useSessionUser, useToken } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import queryKeys from '@/utils/queryKeys'
import { useQuery } from '@tanstack/react-query'

export type studentQueryType = {
    queryId: string
    campus: string
    campus_type: string
    surname: string
    firstname: string
    middlename: string
    admission_number: string
    username: string
    genotype: string
    blood_group: string
    gender: string
    dob: string
    age: string | number
    nationality: string
    state: string
    session_admitted: string
    class: string
    class_sub_class: string
    present_class: string
    sub_class: string
    image: string
    home_address: string
    phone_number: string
    email_address: string
    status: string
    new_id: string | number
}

export const useCompute = () => {
    const apiServices = new APIServices()

    const user = useSessionUser((state) => state.user)

    const classN = user?.class_assigned ? user?.class_assigned : user.class

    // get students by class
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
                }
            })

            // console.log({ fm, sdata: data })

            return fm
        },
    })

    /////////////// get subjects by class  /////////////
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

    // console.log({ classN, user })

    return {
        getStudentByClassName,
        getSubjectByClass,
    }
}
