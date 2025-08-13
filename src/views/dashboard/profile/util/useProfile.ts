import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useMutation, useQuery } from '@tanstack/react-query'

export const useProfile = () => {
    const apiServices = new APIServices()

    // getDepartments
    const getDepartments = useQuery({
        ...queryOptions,
        queryKey: ['GET_DEPARTMENTS'],
        queryFn: () => apiServices.getAllDepartmentList(),
    })

    // updateProfile
    const updateProfile = useMutation({
        mutationFn: apiServices.updateProfile,
    })

    useAutoSignOutOn401([
        getDepartments.error,
        updateProfile.error,
    ])

    return {
        updateProfile,
        getDepartments,
    }
}