import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useDirectorDetails = () => {
    const apiServices = new APIServices()

    //// getDirectorDetails
    const getDirectorDetails = useQuery({
        ...queryOptions,
        queryKey: ['GET_DIRECTOR_OF_STUDIES'],
        queryFn: () => apiServices.getDirectorOfStudies(),
        enabled: true,
        select(data) {
            const newD = data.attributes
            // console.log({ DirectorData: data, newD })
            return newD
        },
    })

    ///// postDirectorDetails
    const postDirectorDetails = useMutation({
        mutationFn: apiServices.addDirectorOfStudies,
    })

    useAutoSignOutOn401([getDirectorDetails.error, postDirectorDetails.error])

    return {
        postDirectorDetails,
        getDirectorDetails,
    }
}