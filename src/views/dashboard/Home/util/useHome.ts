import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useQuery } from '@tanstack/react-query'

export const useHome = () => {
    const apiServices = new APIServices()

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

    const getSchoolPopulation = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCHOOL_POPULATION'],
        queryFn: apiServices.getSchoolPopulation,
        enabled: true,
        select: (data) => {
            const res = data?.data
            return res
        },
    })

    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getSchoolPopulation.error,
    ])

    return {
        getCurrentAcademicPeriod,
        getSchoolPopulation,
    }
}
