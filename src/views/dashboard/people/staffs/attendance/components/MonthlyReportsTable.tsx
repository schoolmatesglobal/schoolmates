import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Skeleton } from '@/components/ui'
import { GetAllStaffsAPR } from '@/services/api-types'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import dayjs from 'dayjs'
import { useMemo } from 'react'

interface MonthlyReportsTableProps {
    staffsData: GetAllStaffsAPR
    selectedDate: Date
    staffsLoading: boolean
    //eslint-disable-next-line
    attendanceData: any
}

const MonthlyReportsTable = ({
    staffsData,
    selectedDate,
    staffsLoading,
    attendanceData,
}: MonthlyReportsTableProps) => {
    const { user: currentUser } = useDesignation()
    const allStaffs = staffsData?.data || []
    const attendanceRecords = attendanceData?.data || []

    // Function to check if current user can view staff details based on designation hierarchy
    const canViewStaffDetails = (
        staffUsername: string,
        staffDesignationId: string,
    ) => {
        const currentUserDesignationId = currentUser?.designation_id
        const currentUserUsername = currentUser?.username

        // If no current user designation, deny access
        if (!currentUserDesignationId) return false

        // Teachers and Account officers can only view their own details
        if (
            currentUserDesignationId === '4' ||
            currentUserDesignationId === '2'
        ) {
            return currentUserUsername === staffUsername
        }

        // Role hierarchy: 6=Superadmin > 3=Principal > 1=Admin
        const roleHierarchy = {
            '6': 6, // Superadmin
            '3': 3, // Principal
            '1': 1, // Admin
            '4': 4, // Teacher
            '2': 2, // Account
            '7': 7, // Student
        }

        const currentUserLevel = roleHierarchy[currentUserDesignationId] || 0
        const staffLevel = roleHierarchy[staffDesignationId] || 0

        // User can view staff details if their level is higher or equal to staff level
        return currentUserLevel >= staffLevel
    }

    // Filter staffs based on role hierarchy
    const staffs = allStaffs.filter((staff) =>
        canViewStaffDetails(
            staff.attributes.username,
            staff.attributes.designation_id?.toString() || '',
        ),
    )

    // Get days in the selected month
    const daysInMonth = dayjs(selectedDate).daysInMonth()
    const monthStart = dayjs(selectedDate).startOf('month')

    const getDayAttendance = (staffId: string, day: number) => {
        const dateStr = monthStart.date(day).format('DD-MM-YYYY')
        return attendanceRecords.find(
            //eslint-disable-next-line
            (record: any) =>
                record.attributes.staff_id === staffId &&
                record.attributes.date_in === dateStr,
        )
    }

    const formatTime = (timeStr: string) => {
        if (!timeStr) return '-'
        return dayjs(`2000-01-01 ${timeStr}`).format('h:mm A')
    }

    //eslint-disable-next-line
    const monthlyColumns: ColumnDef<any>[] = useMemo(() => {
        const columns = [
            // Staff column
            {
                header: () => (
                    <p className="text-black font-bold text-center">STAFF</p>
                ),
                accessorKey: 'staff',
                enableSorting: false,
                //eslint-disable-next-line
                cell: (props: any) => {
                    const staff = props.row.original
                    return (
                        <div className="flex items-center gap-2">
                            {staff.attributes.image ? (
                                <img
                                    src={staff.attributes.image}
                                    alt="Staff"
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                                    <span className="text-white text-xs">
                                        {staff.attributes.firstname?.charAt(
                                            0,
                                        ) || 'N'}
                                        {staff.attributes.surname?.charAt(0) ||
                                            'A'}
                                    </span>
                                </div>
                            )}
                            <div>
                                <p className="font-medium text-[15px] min-w-[150px] line-clamp-1">
                                    {toSentenceCase(staff.attributes.firstname)}{' '}
                                    {toSentenceCase(
                                        staff.attributes.middlename,
                                    )}{' '}
                                    {toSentenceCase(staff.attributes.surname)}
                                </p>
                                <p className="text-[13px] text-gray-600">
                                    (
                                    {staff?.attributes?.username?.toLowerCase()}
                                    )
                                </p>
                            </div>
                        </div>
                    )
                },
            },
        ]

        // Add day columns
        for (let day = 1; day <= daysInMonth; day++) {
            const date = monthStart.date(day)
            columns.push({
                header: () => (
                    <div className="text-center">
                        <p className="text-black font-bold">{day}</p>
                        <p className="text-xs text-gray-500">
                            {date.format('ddd')}
                        </p>
                    </div>
                ),
                accessorKey: `day_${day}`,
                enableSorting: false,
                //eslint-disable-next-line
                cell: (props: any) => {
                    const staff = props.row.original
                    const attendance = getDayAttendance(staff.id, day)
                    return (
                        <div className="text-center min-w-[100px]">
                            {attendance ? (
                                <div className="flex flex-col text-xs">
                                    <span className="text-green-600 font-medium">
                                        In:{' '}
                                        {formatTime(
                                            attendance.attributes.time_in,
                                        )}
                                    </span>
                                    {attendance.attributes.time_out && (
                                        <span className="text-blue-600 font-medium">
                                            Out:{' '}
                                            {formatTime(
                                                attendance.attributes.time_out,
                                            )}
                                        </span>
                                    )}
                                </div>
                            ) : (
                                <span className="text-gray-400">-</span>
                            )}
                        </div>
                    )
                },
            })
        }

        return columns
    }, [daysInMonth, monthStart, attendanceRecords])

    if (staffsLoading) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 w-full" />
                ))}
            </div>
        )
    }

    console.log({ staffs })

    // If there are no attendance records, show empty table
    const tableData = attendanceRecords.length > 0 ? staffs : []

    return (
        <div className="space-y-4">
            <div className="relative w-full overflow-x-auto">
                <DataTable
                    withBorders
                    headerClassName="bg-black/10"
                    columns={monthlyColumns}
                    data={tableData}
                    noData={
                        !staffsLoading &&
                        (attendanceRecords.length === 0 ||
                            tableData.length === 0)
                    }
                    loading={staffsLoading}
                />
            </div>
        </div>
    )
}

export default MonthlyReportsTable
