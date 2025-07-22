import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useAcademicPeriod = () => {
    const apiServices = new APIServices()

    // get current academic period ////
    const getCurrentAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
            // console.log({ capData: data })
            const res= data?.data
            return res ?? {} as GetCurrentAcademicPeriodD
        },
    })

    // post current academic period ///
    const addCurrentAcademicPeriod = useMutation({
        mutationFn: apiServices.postCurrentAcademicPeriod,
    })

    useAutoSignOutOn401([
        addCurrentAcademicPeriod.error,
        getCurrentAcademicPeriod.error,
    ])

    return {
        addCurrentAcademicPeriod,
        getCurrentAcademicPeriod,
    }
}
