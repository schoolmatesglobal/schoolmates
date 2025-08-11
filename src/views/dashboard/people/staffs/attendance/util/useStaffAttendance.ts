import { useMutation, useQuery } from '@tanstack/react-query'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { queryOptions } from '@/config'

const apiServices = new APIServices()

export const useStaffAttendance = (searchParams?: string) => {

    // Get staff attendance
    const getStaffAttendance = useQuery({
        ...queryOptions,
        queryKey: ['staffAttendance'],
        queryFn: () => apiServices.getStaffAttendance(),
    })

    // Get all staffs
    const getAllStaffs = useQuery({
        ...queryOptions,
        queryKey: ['allStaffs', searchParams],
        queryFn: () => apiServices.getAllStaffs(searchParams),
    })

    // Add staff attendance
    const addStaffAttendance = useMutation({
        mutationFn: (attendanceData: {
            staff_id: string
            time_in?: string
            date_in?: string
            time_out?: string
            date_out?: string
        }) => apiServices.addStaffAttendance(attendanceData),
    })

    // Auto sign out on 401
    useAutoSignOutOn401([
        getStaffAttendance.error,
        getAllStaffs.error,
        addStaffAttendance.error,
    ])

    return {
        getStaffAttendance,
        getAllStaffs,
        addStaffAttendance,
    }
}