import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Button, Input, Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { useQueryClient } from '@tanstack/react-query'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import { useMemo, useState } from 'react'
import { TbCheck, TbClock, TbClockOff, TbX } from 'react-icons/tb'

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
    onAddAttendance: (
        data: {
            staff_id: string
            time_in: string
            date_in: string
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
    onAddAttendance,
}: AttendanceTableProps) => {
    const queryClient = useQueryClient()
    const { user: currentUser } = useDesignation()
    const [timeInputs, setTimeInputs] = useState<{
        [staffId: string]: { timeIn: string; timeOut: string }
    }>({})

    const allStaffs = staffsData?.data || []
    const attendanceRecords = attendanceData?.data || []

    // Function to check if current user can view staff details based on designation hierarchy
    const canViewStaffDetails = (staffDesignationId: string) => {
        const currentUserDesignationId = currentUser?.designation_id

        // If no current user designation, deny access
        if (!currentUserDesignationId) return false

        // Role hierarchy: 6=Superadmin > 3=Principal > 2=Account > 1=Admin > 4=Teacher > 7=Student
        const roleHierarchy = {
            '6': 6, // Superadmin
            '3': 5, // Principal
            '2': 4, // Account
            '1': 3, // Admin
            '4': 2, // Teacher
            '7': 1, // Student
        }

        const currentUserLevel = roleHierarchy[currentUserDesignationId] || 0
        const staffLevel = roleHierarchy[staffDesignationId] || 0

        // User can view staff details if their level is higher or equal to staff level
        return currentUserLevel >= staffLevel
    }

    // Filter staffs based on role hierarchy
    const staffs = allStaffs.filter((staff) =>
        canViewStaffDetails(staff.attributes.designation_id?.toString() || ''),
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
        if (isToday && value) {
            const selectedTime = dayjs(
                `${dayjs().format('YYYY-MM-DD')} ${value}`,
            )
            const currentTime = dayjs()

            // Prevent future times on today's date
            if (selectedTime.isAfter(currentTime)) {
                toastUtil(
                    'Invalid Time',
                    'Cannot select a future time for today',
                    'warning',
                )
                return
            }

            if (
                type === 'timeOut' &&
                minMax &&
                selectedTime.isBefore(
                    dayjs(`${dayjs().format('YYYY-MM-DD')} ${minMax}`),
                )
            ) {
                toastUtil(
                    'Invalid Time',
                    'Time out must be after time in',
                    'warning',
                )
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

    // Get max time for today (current time) or null for past dates
    const getMaxTime = () => {
        const isToday = dayjs(selectedDate).isSame(dayjs(), 'day')
        if (isToday) {
            return dayjs().format('HH:mm')
        }
        return undefined
    }

    // const getMinTime = () => {
    //     return '08:00'
    // }

    // Mark attendance
    const markAttendance = (staffId: string, type: 'timeIn' | 'timeOut') => {
        // const currentTime = dayjs().format('HH:mm')
        const timeIn = timeInputs[staffId]?.['timeIn']
        const timeOut = timeInputs[staffId]?.['timeOut']
        // const currentTime = dayjs().format('HH:mm')
        // const timeValue = timeInputs[staffId]?.[type] || currentTime

        // Validate that time is provided for manual entry
        if (!timeIn || !timeOut) {
            toastUtil(
                'Invalid Time',
                'Please input both times before marking attendance',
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
                      time_out: timeOut,
                      date_out: dayjs(selectedDate).format('DD-MM-YYYY'),
                  }
                : {
                      staff_id: staffId,
                      time_in: timeIn,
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
                                        max={getMaxTime()}
                                        className="w-full text-[14px]"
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
                    // const hasTimeIn = attendance?.attributes.time_in
                    const hasTimeOut = attendance?.attributes.time_out
                    const timeIn = timeInputs[staff.id]?.['timeIn']
                    // const timeOut = timeInputs[staff.id]?.["timeOut"]

                    return (
                        <div className="text-center">
                            {hasTimeOut ? (
                                <span className="text-blue-600 font-medium">
                                    {dayjs(
                                        `2000-01-01 ${attendance.attributes.time_out}`,
                                    ).format('h:mm A')}
                                </span>
                            ) : timeIn ? (
                                <div className="flex items-center gap-2 justify-center">
                                    <Input
                                        type="time"
                                        value={
                                            timeInputs[staff.id]?.timeOut || ''
                                        }
                                        max={getMaxTime()}
                                        // min={timeIn}
                                        className="w-full text-sm"
                                        onChange={(e) =>
                                            handleTimeChange(
                                                staff.id,
                                                'timeOut',
                                                e.target.value,
                                                timeIn,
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
                    const hasTimeIn = attendance?.attributes.time_in
                    const hasTimeOut = attendance?.attributes.time_out

                    return (
                        <div className="flex gap-1 justify-center">
                            {!hasTimeIn ? (
                                <Button
                                    size="sm"
                                    variant="solid"
                                    color="green"
                                    icon={<TbClock />}
                                    loading={addingAttendance}
                                    disabled={addingAttendance}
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
                                    disabled={addingAttendance}
                                    onClick={() =>
                                        markAttendance(staff.id, 'timeOut')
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
