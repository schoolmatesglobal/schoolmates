import { queryOptions } from '@/config'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useQuery } from '@tanstack/react-query'

// const apiServices = new APIServices()

export const useSubmissions = () => {
    // TODO: Add submission-related queries here
    // Example placeholder query
    const getSubmissions = useQuery({
        ...queryOptions,
        queryKey: ['GET_ASSIGNMENT_SUBMISSIONS'],
        queryFn: () => Promise.resolve({ data: [] }),
        enabled: false, // Disabled until API is implemented
    })

    useAutoSignOutOn401([getSubmissions.error])

    return {
        getSubmissions,
    }
}
