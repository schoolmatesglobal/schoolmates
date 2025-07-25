import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useResumption = () => {
    const apiServices = new APIServices()

    //// getResumption
    const getResumption = useQuery({
        ...queryOptions,
        queryKey: ['GET_RESUMPTION_DATE'],
        queryFn: () => apiServices.getResumptionDate(),
        enabled: true,
        select(data) {
            const newD = data.data.attributes
            // console.log({ RData: data, newD })
            return newD
        },
    })

    ///// postResumption
    const postResumption = useMutation({
        mutationFn: apiServices.postResumptionDate,
    })

    useAutoSignOutOn401([getResumption.error, postResumption.error])

    return {
        postResumption,
        getResumption,
    }
}
