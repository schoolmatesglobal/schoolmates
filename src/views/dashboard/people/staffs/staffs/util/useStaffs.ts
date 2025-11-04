import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useStaffStore } from './staffStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useStaffs = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useStaffStore((state) => state)
    const user = useSessionUser((state) => state.user)

    // getAllStaffs
    const getStaffs = useQuery({
        ...queryOptions,
        queryKey: ['GET_STAFFS', searchParams],
        queryFn: () => apiServices.getAllStaffs(searchParams),
        refetchOnWindowFocus: true,
        select(data) {
            const sData = data.data?.map((s) => ({
                id: s.id,
                ...s.attributes,
            }))
            const sorted = sortArray(sData, 'id', 'asc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredStaff = (id) =>
                sorted?.find(
                    (s) =>
                        parseInt(s.id) == parseInt(id) ||
                        parseInt(s.id) === parseInt(id),
                )

            console.log({
                sData,
                gsData: data,
                sorted,
            })

            return {
                filteredStaff,
                staffList: sorted,
                pagination: data.pagination,
            }
        },
    })

    // getAllRoles
    const getRoles = useQuery({
        ...queryOptions,
        queryKey: ['GET_ROLES_STAFFS'],
        queryFn: () => apiServices.getRole(),
    })

    // getAllDepartments
    const getDepartments = useQuery({
        ...queryOptions,
        queryKey: ['GET_DEPARTMENTS_STAFFS'],
        queryFn: () => apiServices.getAllDepartmentList(),
    })

    // getAllCampuses
    const getCampuses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CAMPUSES_STAFFS'],
        queryFn: () => apiServices.getAllCampuses(),
    })

    // getAllPreschools
    const getPreschools = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRESCHOOLS_STAFFS'],
        queryFn: () => apiServices.getPreSchools(),
        select(data) {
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

            console.log({
                dataP: data,
                filteredPreschool,
                sorted,
            })

            return {
                filteredPreschool,
                preschoolList: sorted,
            }
        },
    })

    // getAllClasses
    const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CLASSES_STAFFS'],
        queryFn: () => apiServices.getAllClasses(),
    })

    // getAcademicPeriod
    // const getAcademicPeriod = useQuery({
    //     ...queryOptions,
    //     queryKey: ['GET_ACADEMIC_PERIOD'],
    //     queryFn: () => apiServices.getAcademicPeriod(),
    // })

    // updateStaff
    const updateStaff = useMutation({
        mutationFn: apiServices.updateStaff,
    })
    // addStaff
    const postStaff = useMutation({
        mutationFn: apiServices.addStaff,
    })
    // deleteStaff
    const deleteStaff = useMutation({
        mutationFn: apiServices.deleteStaff,
    })
    // enableStaff
    const enableStaff = useMutation({
        mutationFn: apiServices.enableStaff,
    })
    // disableStaff
    const disableStaff = useMutation({
        mutationFn: apiServices.disableStaff,
    })

    useAutoSignOutOn401([
        getStaffs.error,
        getRoles.error,
        getDepartments.error,
        getCampuses.error,
        getClasses.error,
        getPreschools.error,
        // getAcademicPeriod.error,
        deleteStaff.error,
        postStaff.error,
        updateStaff.error,
        enableStaff.error,
        disableStaff.error,
    ])

    return {
        user,
        updateStaff,
        postStaff,
        deleteStaff,
        enableStaff,
        disableStaff,
        getStaffs,
        getRoles,
        getDepartments,
        getCampuses,
        getClasses,
        getPreschools,
        // getAcademicPeriod,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
