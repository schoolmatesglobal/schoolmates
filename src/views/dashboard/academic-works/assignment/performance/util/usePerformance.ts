import { queryOptions } from '@/config'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useQuery } from '@tanstack/react-query'

// const apiServices = new APIServices()

export const usePerformance = () => {
    // TODO: Add performance-related queries here
    // Example placeholder query
    const getAssignmentPerformance = useQuery({
        ...queryOptions,
        queryKey: ['GET_ASSIGNMENT_PERFORMANCE'],
        queryFn: () => Promise.resolve({ data: [] }),
        enabled: false, // Disabled until API is implemented
    })

    useAutoSignOutOn401([getAssignmentPerformance.error])

    return {
        getAssignmentPerformance,
    }
}
