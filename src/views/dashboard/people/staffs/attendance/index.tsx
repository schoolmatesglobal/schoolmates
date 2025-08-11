import { Container } from '@/components/shared'
import { Card, Tabs } from '@/components/ui'
import AttendanceTable from './components/AttendanceTable'
import MonthlyReportsTable from './components/MonthlyReportsTable'
import AttendanceActions from './components/AttendanceActions'
import { useStaffAttendance } from './util/useStaffAttendance'
import { useState } from 'react'
import { GetAllStaffsAPR } from '@/services/api-types'
import dayjs from 'dayjs'
import { useDesignation } from '@/utils/useDesignation'

const StaffAttendance = () => {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date())
    const [activeTab, setActiveTab] = useState<string>('input')
    const { user: currentUser } = useDesignation()

    const {
        getStaffAttendance: {
            data: attendanceData,
            isLoading: attendanceLoading,
            refetch,
        },
        getAllStaffs: { data: staffsData, isLoading: staffsLoading },
        addStaffAttendance: {
            mutate: addAttendance,
            isPending: addingAttendance,
        },
    } = useStaffAttendance()

    const canViewStaffDetails = (staffEmail: string) => {
        const currentUserDesignationId = currentUser?.designation_id
        const currentUserEmail = currentUser?.email

        // If no current user designation, deny access
        if (!currentUserDesignationId || !currentUserEmail) return false

        // Role hierarchy: 6=Superadmin > 3=Principal > 1=Admin > 2=Account > 4=Teacher > 7=Student
        // const roleHierarchy = {
        //     '6': 6, // Superadmin
        //     '3': 5, // Principal
        //     '1': 4, // Admin
        //     '2': 3, // Account
        //     '4': 2, // Teacher
        //     '7': 1, // Student
        // }

        // const currentUserLevel = roleHierarchy[currentUserDesignationId] || 0

        // Teachers and Account officers can only view their own details
        if (
            currentUserDesignationId === '4' ||
            currentUserDesignationId === '2'
        ) {
            return staffEmail === currentUserEmail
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

    const attendanceRecords = attendanceData?.data || []
    const allStaffs = staffsData?.data || []

    // Filter staffs based on role hierarchy
    const staffs = allStaffs.filter((staff) =>
        canViewStaffDetails(staff.attributes.email || ''),
    )
    const attends = attendanceRecords.filter((record) =>
        staffs.some((staff) => staff.id === record.attributes.staff_id),
    )

    console.log({
        attendanceData,
        staffsData,
        currentUser,
    })

    return (
        <Container className="h-full">
            <div className="flex flex-col gap-4">
                <Card className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                        {/* <div>
                            <h3 className="text-xl font-bold text-gray-900">
                                Staff Daily Attendance
                            </h3>
                            <p className="text-gray-600 mt-1">
                                Track and manage daily staff attendance
                            </p>
                        </div> */}
                        <div className=" ">
                            <p className="font-semibold text-[18px] text-blue-900 mb-2">
                                {activeTab === 'input' ? (
                                    <>
                                        {/* Attendance for{' '} */}
                                        {dayjs(
                                            selectedDate,
                                            'DD-MM-YYYY',
                                        ).format('dddd, MMMM Do YYYY')}
                                    </>
                                ) : (
                                    <>
                                        {/* Monthly Attendance Report for{' '} */}
                                        {dayjs(selectedDate).format(
                                            'MMMM YYYY',
                                        )}
                                    </>
                                )}
                            </p>
                            {activeTab === 'input' && (
                                <p className="text-sm text-gray-600">
                                    Total Staff: {staffs.length} | Present:{' '}
                                    {
                                        attends.filter(
                                            (r) =>
                                                r.attributes.date_in ===
                                                dayjs(selectedDate).format(
                                                    'DD-MM-YYYY',
                                                ),
                                        ).length
                                    }
                                </p>
                            )}
                            {activeTab === 'reports' && (
                                <p className="text-sm text-gray-600">
                                    Total Staff: {staffs.length}
                                </p>
                            )}
                        </div>
                        <AttendanceActions
                            selectedDate={selectedDate}
                            setSelectedDate={setSelectedDate}
                            activeTab={activeTab}
                            onRefresh={refetch}
                        />
                    </div>

                    <Tabs
                        value={activeTab}
                        className="w-full mb-[20px]"
                        onChange={setActiveTab}
                    >
                        <Tabs.TabList className="flex border-b border-gray-300 w-full">
                            <Tabs.TabNav
                                value="input"
                                className="px-6 py-3 font-semibold text-sm border-b-2 transition-colors"
                            >
                                Input
                            </Tabs.TabNav>
                            <Tabs.TabNav
                                value="reports"
                                className="px-6 py-3 font-semibold text-sm border-b-2 transition-colors"
                            >
                                Reports
                            </Tabs.TabNav>
                        </Tabs.TabList>
                    </Tabs>

                    {activeTab === 'input' ? (
                        <AttendanceTable
                            attendanceData={attendanceData}
                            staffsData={staffsData as GetAllStaffsAPR}
                            selectedDate={selectedDate}
                            attendanceLoading={attendanceLoading}
                            staffsLoading={staffsLoading}
                            addingAttendance={addingAttendance}
                            onAddAttendance={(data, options) =>
                                addAttendance(data, options)
                            }
                        />
                    ) : (
                        <MonthlyReportsTable
                            staffsData={staffsData as GetAllStaffsAPR}
                            selectedDate={selectedDate}
                            staffsLoading={staffsLoading}
                            attendanceData={attendanceData}
                        />
                    )}
                </Card>
            </div>
        </Container>
    )
}

export default StaffAttendance
// dance
