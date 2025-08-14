import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Button, Input, Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import { useMemo, useState } from 'react'
import { TbCheck, TbClock, TbClockOff, TbSearch, TbX } from 'react-icons/tb'

dayjs.extend(advancedFormat)

interface Staff {
    sch_id: string
    campus: string
    designation_id: string
    designation: string
    department: string
    surname: string
    firstname: string
    middlename: string
    username: string
    email: string
    phoneno: string
    address: string
    image: string
    class_assigned: string
    campus_type: string
    is_preschool: string
    signature: string
    teacher_type: string
    status: string
    //eslint-disable-next-line
    subjects: any[]
    plan: string
}

interface AttendanceRecord {
    id: string
    attributes: {
        staff_id: string
        time_in: string
        date_in: string
        time_out?: string
        date_out?: string
    }
}

interface AttendanceTableProps {
    attendanceData: { data: AttendanceRecord[] } | undefined
    staffsData:
        | {
              status: boolean
              message: string
              data: {
                  id: string
                  attributes: Staff
              }[]
              pagination: {
                  current_page: number
                  last_page: number
                  per_page: number
                  total: number
                  prev_page_url: string | null
                  next_page_url: string | null
              }
          }
        | undefined
    selectedDate: Date
    attendanceLoading: boolean
    staffsLoading: boolean
    addingAttendance: boolean
    searchParams?: string
    onSearchParamsChange?: (params: string) => void
    onAddAttendance: (
        data: {
            staff_id: string
            time_in?: string
            date_in?: string
            time_out?: string
            date_out?: string
        },
        options?: {
            onSuccess?: () => void
            //eslint-disable-next-line
            onError?: (error: any) => void
        },
    ) => void
}

const AttendanceTable = ({
    attendanceData,
    staffsData,
    selectedDate,
    // attendanceLoading,
    staffsLoading,
    addingAttendance,
    searchParams,
    onSearchParamsChange,
    onAddAttendance,
}: AttendanceTableProps) => {
    const queryClient = useQueryClient()
    const { user: currentUser } = useDesignation()
    const [searchQuery, setSearchQuery] = useState('')
    const [timeInputs, setTimeInputs] = useState<{
        [staffId: string]: { timeIn: string; timeOut: string }
    }>({})

    const allStaffs = staffsData?.data || []
    const attendanceRecords = attendanceData?.data || []

    // Handle search submission
    const handleSearch = () => {
        if (searchQuery.trim() && onSearchParamsChange) {
            onSearchParamsChange(searchQuery.trim())
        } else if (onSearchParamsChange) {
            onSearchParamsChange('')
        }
    }

    // Handle search input key press
    const handleSearchKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch()
        }
    }

    // Clear search
    const handleClearSearch = () => {
        setSearchQuery('')
        if (onSearchParamsChange) {
            onSearchParamsChange('')
        }
    }

    // Function to check if current user can view staff details based on designation hierarchy
    const canViewStaffDetails = (
        staffUsername: string,
        staffDesignationId: string,
    ) => {
        const currentUserDesignationId = currentUser?.designation_id
        const currentUserUsername = currentUser?.username

        // If no current user designation, deny access
        if (!currentUserDesignationId || !currentUserUsername) return false

        // Role hierarchy: 6=Superadmin > 3=Principal > 1=Admin > 2=Account > 4=Teacher > 7=Student
        // const roleHierarchy = {
        //     '6': 6, // Superadmin
        //     '3': 5, // Principal
        //     '1': 4, // Admin
        //     '2': 3, // Account
        //     '4': 2, // Teacher
        //     '7': 1, // Student
        // }

        console.log({
          staffDesignationId  
        })

        // const currentUserLevel = roleHierarchy[currentUserDesignationId] || 0

        // Teachers and Account officers can only view their own details
        if (
            currentUserDesignationId === '4' ||
            currentUserDesignationId === '2'
        ) {
            return staffUsername === currentUserUsername
        }

        // Admin, Principal, and Superadmin can view all staff
        if (
            currentUserDesignationId === '1' ||
            currentUserDesignationId === '3' ||
            currentUserDesignationId === '6'
        ) {
            return true
        }

        return false
    }

    // Function to check if clock in/out buttons should be enabled based on user role and date
    const canPerformAttendanceAction = () => {
        const currentUserDesignationId = currentUser?.designation_id
        const isToday = dayjs(selectedDate).isSame(dayjs(), 'day')

        // Teachers and Account officers can only clock in/out on current date
        if (
            currentUserDesignationId === '4' ||
            currentUserDesignationId === '2'
        ) {
            return isToday
        }

        // Admin, Principal, and Superadmin can clock in/out on any date
        if (
            currentUserDesignationId === '1' ||
            currentUserDesignationId === '3' ||
            currentUserDesignationId === '6'
        ) {
            return true
        }

        return false
    }

    // Filter staffs based on role hierarchy
    const staffs = allStaffs.filter((staff) =>
        canViewStaffDetails(
            staff.attributes.username || '',
            staff.attributes.designation_id?.toString() || '',
        ),
    )

    // Get attendance record for a specific staff on selected date
    const getStaffAttendance = (staffId: string) => {
        return attendanceRecords.find(
            (record) =>
                record.attributes.staff_id === staffId &&
                record.attributes.date_in ===
                    dayjs(selectedDate).format('DD-MM-YYYY'),
        )
    }

    // Handle time input change with validation
    const handleTimeChange = (
        staffId: string,
        type: 'timeIn' | 'timeOut',
        value: string,
        minMax?: string,
    ) => {
        // Check if selected date is today and validate time
        const isToday = dayjs(selectedDate).isSame(dayjs(), 'day')
        const isFutureDate = dayjs(selectedDate).isAfter(dayjs(), 'day')

        // Prevent time entry for future dates
        if (isFutureDate) {
            toastUtil(
                'Invalid Date',
                'Cannot enter time for future dates',
                'warning',
            )
            // Clear the invalid input
            setTimeInputs((prev) => ({
                ...prev,
                [staffId]: {
                    ...prev[staffId],
                    [type]: '',
                },
            }))
            return
        }

        if (value) {
            const selectedTime = dayjs(
                `${dayjs(selectedDate).format('YYYY-MM-DD')} ${value}`,
            )

            // Prevent future times on today's date for both timeIn and timeOut
            if (isToday) {
                const currentTime = dayjs()
                if (selectedTime.isAfter(currentTime)) {
                    toastUtil(
                        'Invalid Time',
                        'Cannot select a future time for today',
                        'warning',
                    )
                    // Clear the invalid input
                    setTimeInputs((prev) => ({
                        ...prev,
                        [staffId]: {
                            ...prev[staffId],
                            [type]: '',
                        },
                    }))
                    return
                }
            }

            // Validate time out is after time in (for any date)
            if (
                type === 'timeOut' &&
                minMax &&
                selectedTime.isBefore(
                    dayjs(
                        `${dayjs(selectedDate).format('YYYY-MM-DD')} ${minMax}`,
                    ),
                )
            ) {
                toastUtil(
                    'Invalid Time',
                    'Time out must be after time in',
                    'warning',
                )
                // Clear the invalid input
                setTimeInputs((prev) => ({
                    ...prev,
                    [staffId]: {
                        ...prev[staffId],
                        [type]: '',
                    },
                }))
                return
            }
        }

        setTimeInputs((prev) => ({
            ...prev,
            [staffId]: {
                ...prev[staffId],
                [type]: value,
            },
        }))
    }

    // Get max time for today (current time) or null for future dates
    const getMaxTime = () => {
        const isToday = dayjs(selectedDate).isSame(dayjs(), 'day')
        const isFutureDate = dayjs(selectedDate).isAfter(dayjs(), 'day')

        // Disable time input for future dates
        if (isFutureDate) {
            return null
        }

        // For today, set max time to current time
        if (isToday) {
            return dayjs().format('HH:mm')
        }

        // For past dates, allow any time
        return '23:59'
    }

    // const getMinTime = () => {
    //     return '08:00'
    // }

    // Mark attendance
    const markAttendance = (
        staffId: string,
        type: 'timeIn' | 'timeOut',
        timeClockedIn?: string,
    ) => {
        // const currentTime = dayjs().format('HH:mm')
        const timeIn = timeInputs[staffId]?.['timeIn']
        const timeOut = timeInputs[staffId]?.['timeOut']
        // const currentTime = dayjs().format('HH:mm')
        // const timeValue = timeInputs[staffId]?.[type] || currentTime

        // Validate that time is provided for manual entry
        if (type === 'timeIn' && !timeIn) {
            toastUtil(
                'Select Time',
                'Please select time in before Clocking In',
                'warning',
            )
            return
        }
        if (type === 'timeOut' && !timeOut) {
            toastUtil(
                'Select Time',
                'Please select time out before Clocking Out',
                'warning',
            )
            return
        }
        // if (!timeValue) {
        //     toastUtil('Invalid Time', 'Please select a time before marking attendance', 'warning')
        //     return
        // }

        const payload =
            type === 'timeIn'
                ? {
                      staff_id: staffId,
                      time_in: timeIn,
                      date_in: dayjs(selectedDate).format('DD-MM-YYYY'),
                      time_out: '',
                      //   time_out: timeOut,
                      date_out: dayjs(selectedDate).format('DD-MM-YYYY'),
                  }
                : {
                      staff_id: staffId,
                      time_in: timeClockedIn,
                      date_in: dayjs(selectedDate).format('DD-MM-YYYY'),
                      time_out: timeOut,
                      date_out: dayjs(selectedDate).format('DD-MM-YYYY'),
                  }

        onAddAttendance(payload, {
            onSuccess: () => {
                toastUtil(
                    'Success',
                    'Attendance marked successfully',
                    'success',
                )
                queryClient.invalidateQueries({ queryKey: ['staffAttendance'] })
                // Clear the input after successful marking
                setTimeInputs((prev) => ({
                    ...prev,
                    [staffId]: {
                        ...prev[staffId],
                        [type]: '',
                    },
                }))
            },
            // eslint-disable-next-line
            onError: (error: any) => {
                toastUtil(
                    'Error',
                    error?.response?.data?.message ||
                        'Failed to mark attendance',
                    'danger',
                )
            },
        })
    }

    //eslint-disable-next-line
    const attendanceColumns: ColumnDef<any>[] = useMemo(
        () => [
            //staff
            {
                header: () => (
                    <p className="text-black font-bold text-center">STAFF</p>
                ),
                accessorKey: 'staff',
                enableSorting: false,
                cell: (props) => {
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
            //role
            {
                header: () => (
                    <p className="text-black font-bold text-center">ROLE</p>
                ),
                accessorKey: 'role',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.attributes.designation || 'N/A'}
                    </p>
                ),
            },
            //time in
            {
                header: () => (
                    <p className="text-black font-bold text-center">TIME IN</p>
                ),
                accessorKey: 'timeIn',
                enableSorting: false,
                cell: (props) => {
                    const staff = props.row.original
                    const attendance = getStaffAttendance(staff.id)
                    const hasTimeIn = attendance?.attributes?.time_in

                    return (
                        <div className="text-center">
                            {hasTimeIn ? (
                                <span className="text-green-600 font-medium">
                                    {dayjs(
                                        `2000-01-01 ${attendance.attributes.time_in}`,
                                    ).format('h:mm A')}
                                </span>
                            ) : (
                                <div className="flex items-center gap-2 justify-center">
                                    <Input
                                        type="time"
                                        value={
                                            timeInputs[staff.id]?.timeIn || ''
                                        }
                                        className="w-full text-[14px]"
                                        // max={getMaxTime()}
                                        disabled={
                                            dayjs(selectedDate).isAfter(
                                                dayjs(),
                                                'day',
                                            ) || !canPerformAttendanceAction()
                                        }
                                        onChange={(e) =>
                                            handleTimeChange(
                                                staff.id,
                                                'timeIn',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    )
                },
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">TIME OUT</p>
                ),
                accessorKey: 'timeOut',
                enableSorting: false,
                cell: (props) => {
                    const staff = props.row.original
                    const attendance = getStaffAttendance(staff.id)
                    const hasTimeIn = attendance?.attributes.time_in
                    const hasTimeOut = attendance?.attributes.time_out
                    // const timeIn = timeInputs[staff.id]?.['timeIn']
                    // const timeOut = timeInputs[staff.id]?.["timeOut"]

                    return (
                        <div className="text-center">
                            {hasTimeOut ? (
                                <span className="text-blue-600 font-medium">
                                    {dayjs(
                                        `2000-01-01 ${attendance.attributes.time_out}`,
                                    ).format('h:mm A')}
                                </span>
                            ) : hasTimeIn ? (
                                <div className="flex items-center gap-2 justify-center">
                                    <Input
                                        type="time"
                                        value={
                                            timeInputs[staff.id]?.timeOut || ''
                                        }
                                        className="w-full text-sm"
                                        // max={getMaxTime()}
                                        disabled={
                                            dayjs(selectedDate).isAfter(
                                                dayjs(),
                                                'day',
                                            ) || !canPerformAttendanceAction()
                                        }
                                        onChange={(e) =>
                                            handleTimeChange(
                                                staff.id,
                                                'timeOut',
                                                e.target.value,
                                                attendance.attributes.time_in,
                                            )
                                        }
                                    />
                                </div>
                            ) : (
                                <span className="text-gray-400">-</span>
                            )}
                        </div>
                    )
                },
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">STATUS</p>
                ),
                accessorKey: 'status',
                enableSorting: false,
                cell: (props) => {
                    const staff = props.row.original
                    const attendance = getStaffAttendance(staff.id)
                    const hasTimeIn = attendance?.attributes.time_in
                    const hasTimeOut = attendance?.attributes.time_out

                    return (
                        <div className="flex justify-center">
                            {hasTimeOut ? (
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                                    <TbClockOff className="w-3 h-3" />
                                    Completed
                                </span>
                            ) : hasTimeIn ? (
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                    <TbClock className="w-3 h-3" />
                                    Present
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                                    <TbX className="w-3 h-3" />
                                    Absent
                                </span>
                            )}
                        </div>
                    )
                },
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ACTIONS</p>
                ),
                accessorKey: 'actions',
                enableSorting: false,
                cell: (props) => {
                    const staff = props.row.original
                    const attendance = getStaffAttendance(staff.id)
                    const timeClockedIn = attendance?.attributes.time_in
                    const hasTimeOut = attendance?.attributes.time_out

                    return (
                        <div className="flex gap-1 justify-center">
                            {!timeClockedIn ? (
                                <Button
                                    size="sm"
                                    variant="solid"
                                    color="green"
                                    icon={<TbClock />}
                                    loading={addingAttendance}
                                    disabled={
                                        addingAttendance ||
                                        !canPerformAttendanceAction()
                                    }
                                    onClick={() =>
                                        markAttendance(staff.id, 'timeIn')
                                    }
                                >
                                    Clock In
                                </Button>
                            ) : !hasTimeOut ? (
                                <Button
                                    size="sm"
                                    variant="solid"
                                    color="blue"
                                    icon={<TbClockOff />}
                                    loading={addingAttendance}
                                    disabled={
                                        addingAttendance ||
                                        !canPerformAttendanceAction()
                                    }
                                    onClick={() =>
                                        markAttendance(
                                            staff.id,
                                            'timeOut',
                                            timeClockedIn,
                                        )
                                    }
                                >
                                    Clock Out
                                </Button>
                            ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                                    <TbCheck className="w-3 h-3" />
                                    Complete
                                </span>
                            )}
                        </div>
                    )
                },
            },
        ],
        [timeInputs, addingAttendance, selectedDate, attendanceRecords],
    )

    if (staffsLoading) {
        return (
            <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 w-full" />
                ))}
            </div>
        )
    }

    console.log({
        attendanceRecords,
        selectedDate,
        timeInputs,
        getMaxTime: getMaxTime(),
    })

    return (
        <div className="space-y-4">
            {/* Search Interface */}
            <div className="">
                <div className="flex flex-col lg:flex-row lg:items-end gap-4">
                    <div className="flex-1 max-w-md">
                        <Input
                            value={searchQuery}
                            placeholder="Enter search term..."
                            className="w-full h-11 border-gray-300 focus:border-gray-500 focus:ring-gray-500 rounded-lg shadow-sm"
                            onKeyPress={handleSearchKeyPress}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-3 flex-wrap">
                        <Button
                            variant="solid"
                            disabled={!searchQuery.trim()}
                            className="h-11 flex-[1] w-fit"
                            icon={<TbSearch className="text-lg" />}
                            onClick={handleSearch}
                        >
                            Search
                        </Button>
                        {searchParams && (
                            <Button
                                variant="default"
                                className="h-11 px-4 flex-[1] w-fit border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-all duration-200"
                                onClick={handleClearSearch}
                            >
                                Clear Search
                            </Button>
                        )}
                    </div>
                </div>
                {searchParams && (
                    <div className="mt-4 p-3 bg-blue-100/50 rounded-lg border border-blue-300/50">
                        <div className="flex flex-col md:flex-row md:items-center gap-2 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-900 rounded-full"></div>
                                <span className="font-semibold text-blue-900">
                                    Active search:
                                </span>
                            </div>
                            <span className="text-gray-700 font-mono bg-white px-2 py-1 rounded border">{`"${searchQuery}"`}</span>
                        </div>
                    </div>
                )}
                <p className="text-[13px] text-gray-500 mb-1 mt-[10px]">
                    <span className="font-semibold">NB: </span>Search by First
                    Name, Last Name, Email, Username or Class Assigned.
                </p>
            </div>

            <div className="relative w-full">
                <DataTable
                    withBorders
                    headerClassName="bg-black/10"
                    columns={attendanceColumns}
                    data={staffs}
                    noData={!staffsLoading && staffs?.length === 0}
                    loading={staffsLoading}
                />
            </div>
        </div>
    )
}

export default AttendanceTable
