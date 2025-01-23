import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser, useToken } from '@/store/authStore'
import queryKeys from '@/utils/queryKeys'
import { useQuery } from '@tanstack/react-query'

export type schoolQueryType = {
    queryId: string
    sch_id: string
    schemail: string
    schlogo: string
    schmotto: string
    schname: string
    schphone: string
    schwebsite: string
}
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

    const getStudentByClassName = useQuery<studentQueryType[], Error>({
        ...queryOptions,
        queryKey: [queryKeys.GET_STUDENT_BY_CLASS, classN],
        queryFn: () => apiServices.getStudentByClass(classN),
        enabled: Boolean(classN),
        select(data) {
            const fm = apiServices.formatData(data)?.map((obj, index) => {
                const newObj = { ...obj }
                newObj.new_id = index + 1
                return newObj
            })

            // console.log({ fm, sdata: data })

            return fm
        },
    })

    // console.log({ classN, user })

    return {
        getStudentByClassName,
    }
}
