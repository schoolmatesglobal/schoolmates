import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useCampusStore } from './campusStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useCampuses = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useCampusStore((state) => state)
    const user = useSessionUser((state) => state.user)

    // getAllCampuses
    const getCampuses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CAMPUSES', searchParams],
        queryFn: () => apiServices.getAllCampuses(),
        refetchOnWindowFocus: true,
        select(data) {
            const cData =
                data.data?.map((c) => ({
                    id: c.id,
                    ...c.attributes,
                })) || []

            const sorted =
                (cData.length > 0
                    ? sortArray(cData, 'id', 'asc', 'number')?.map((st, i) => ({
                          ...st,
                          new_id: i + 1,
                      }))
                    : []) || []

            const filteredCampus = (id: string) =>
                sorted?.find(
                    (c) =>
                        parseInt(c.id) == parseInt(id) ||
                        parseInt(c.id) === parseInt(id),
                )

            return {
                filteredCampus,
                campusList: sorted,
            }
        },
    })

    // updateCampus
    const updateCampus = useMutation({
        mutationFn: apiServices.updateCampus,
    })

    // addCampus
    const postCampus = useMutation({
        mutationFn: apiServices.addCampus,
    })

    // deleteCampus
    const deleteCampus = useMutation({
        mutationFn: apiServices.deleteCampus,
    })

    // toggleCampusStatus
    const toggleCampusStatus = useMutation({
        mutationFn: apiServices.toggleCampusStatus,
    })

    useAutoSignOutOn401([
        getCampuses.error,
        deleteCampus.error,
        postCampus.error,
        updateCampus.error,
        toggleCampusStatus.error,
    ])

    return {
        user,
        updateCampus,
        postCampus,
        deleteCampus,
        toggleCampusStatus,
        getCampuses,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
