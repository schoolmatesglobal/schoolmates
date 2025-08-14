import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useDepartmentStore } from './departmentStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useDepartments = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useDepartmentStore((state) => state)
    const user = useSessionUser((state) => state.user)

    // getAllDepartmentList
    const getDepartments = useQuery({
        ...queryOptions,
        queryKey: ['GET_DEPARTMENTS'],
        queryFn: () => apiServices.getAllDepartmentList(),
        select(data) {
            const dData =
                data.data?.map((d) => ({
                    id: d.id,
                    department_id: d.attributes.department_id,
                    department_name: d.attributes.department_name,
                })) || []
            const sorted =
                (dData.length > 0
                    ? sortArray(dData, 'id', 'desc', 'number')?.map(
                          (st, i) => ({
                              ...st,
                              new_id: i + 1,
                          }),
                      )
                    : []) || []
            const filteredDepartment = (id: string) =>
                dData?.find((d) => d.id === id)

            return {
                filteredDepartment,
                departmentList: sorted,
            }
        },
    })

    // updateDepartment
    const updateDepartment = useMutation({
        mutationFn: apiServices.updateDepartment,
    })

    // createDepartment
    const postDepartment = useMutation({
        mutationFn: apiServices.createDepartment,
    })

    // deleteDepartment
    const deleteDepartment = useMutation({
        mutationFn: apiServices.deleteDepartment,
    })

    useAutoSignOutOn401([
        getDepartments.error,
        deleteDepartment.error,
        postDepartment.error,
        updateDepartment.error,
    ])

    return {
        user,
        updateDepartment,
        postDepartment,
        deleteDepartment,
        getDepartments,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
