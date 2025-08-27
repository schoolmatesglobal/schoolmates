import { queryOptions } from '@/config'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useQuery } from '@tanstack/react-query'

// const apiServices = new APIServices()

export const useResults = () => {
    // TODO: Add results-related queries here
    // Example placeholder query
    const getAssignmentResults = useQuery({
        ...queryOptions,
        queryKey: ['GET_ASSIGNMENT_RESULTS'],
        queryFn: () => Promise.resolve({ data: [] }),
        enabled: false, // Disabled until API is implemented
    })
    useAutoSignOutOn401([getAssignmentResults.error])

    return {
        getAssignmentResults,
    }
}
