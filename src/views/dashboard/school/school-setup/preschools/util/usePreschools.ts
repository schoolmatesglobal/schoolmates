import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { usePreschoolStore } from './preschoolStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const usePreschools = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        usePreschoolStore((state) => state)
    const user = useSessionUser((state) => state.user)

    // getAllPreschools
    const getPreschools = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRESCHOOLS'],
        queryFn: () => apiServices.getPreSchools(),
        select(data) {
            // console.log({
            //     dataP: data,
            // })
            const pData = data.data?.map((p) => ({
                id: p.id,
                name: p.attributes.name,
                campus: p.attributes.campus,
            }))
            const sorted = sortArray(pData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredPreschool = (id) => pData?.find((p) => p.id === id)

            return {
                filteredPreschool,
                preschoolList: sorted,
            }
        },
    })

    // updatePreschool
    const updatePreschool = useMutation({
        mutationFn: apiServices.editPreSchool,
    })
    // addPreschool
    const postPreschool = useMutation({
        mutationFn: apiServices.postPreSchool,
    })
    // deletePreschool
    const deletePreschool = useMutation({
        mutationFn: apiServices.deletePreSchool,
    })

    useAutoSignOutOn401([
        getPreschools.error,
        deletePreschool.error,
        postPreschool.error,
        updatePreschool.error,
    ])

    return {
        user,
        updatePreschool,
        postPreschool,
        deletePreschool,
        getPreschools,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
