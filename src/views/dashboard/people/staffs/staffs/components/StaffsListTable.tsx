import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Button, Input, Tooltip } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
    TbPencil,
    TbSearch,
    TbTrash,
    TbUserCheck,
    TbUserX,
} from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { StaffList } from '../util/constant'
import { useStaffs } from '../util/useStaffs'

const StaffsListTable = () => {
    const navigate = useNavigate()
    // const location = useLocation()
    // const queryClient = useQueryClient()
    const [searchQuery, setSearchQuery] = useState('')
    const [searchParams, setSearchParams] = useState('')

    const {
        getStaffs: { data, refetch, isLoading: getStaffsLoading },
        postStaff: { isPending: postStaffPending },
        updateStaff: { isPending: updateStaffPending },
        getRoles: { data: rolesData, isLoading: rolesLoading },
        tableData,
        setTableData,
        filterValue,
        deleteStaff,
        enableStaff,
        disableStaff,
    } = useStaffs(searchParams)

    const { user: currentUser } = useDesignation()
    // const staffs = data
    const staffList = data?.staffList
    // const { pageIndex, pageSize, sort, query } = tableData
    // const [isMounted, setIsMounted] = useState(false)
    const isMounted = useRef(false)
    const [staffData, setStaffData] = useState<StaffList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [enableConfirmationOpen, setEnableConfirmationOpen] = useState(false)
    const [disableConfirmationOpen, setDisableConfirmationOpen] =
        useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [toToggleId, setToToggleId] = useState('')
    const [toToggleAction, setToToggleAction] = useState<'enable' | 'disable'>(
        'enable',
    )
    // const [selectedRows, setSelectedRows] = useState<string[]>([])
    const [activeTab, setActiveTab] = useState<'all' | 'login'>('all')

    // Handle search submission
    const handleSearch = () => {
        if (searchQuery.trim()) {
            setSearchParams(searchQuery.trim())
        } else {
            setSearchParams('')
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
        setSearchParams('')
    }

    const handleDelete = (row) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }

    const allLoading =
        getStaffsLoading ||
        postStaffPending ||
        updateStaffPending ||
        rolesLoading ||
        enableStaff.isPending ||
        disableStaff.isPending

    const handleEdit = (row) => {
        navigate(`/people/staffs/staffs/${row.id}`)
    }

    const handleToggleStatus = (row) => {
        const isActive = row.status === 'active'
        setToToggleId(row.id)

        if (isActive) {
            setToToggleAction('disable')
            setDisableConfirmationOpen(true)
        } else {
            setToToggleAction('enable')
            setEnableConfirmationOpen(true)
        }
    }

    const handleConfirmDelete = () => {
        deleteStaff.mutate(toDeleteId, {
            onSuccess: () => {
                refetch()
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Staff Deleted',
                    'Staff deleted successfully',
                    'success',
                )
            },
            onError: () => {
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Staff Delete Failed',
                    'Failed to delete staff',
                    'danger',
                )
            },
        })
    }

    const handleConfirmToggle = () => {
        const mutation =
            toToggleAction === 'disable' ? disableStaff : enableStaff

        mutation.mutate(
            { id: toToggleId },
            {
                onSuccess: () => {
                    refetch()
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Staff Status Updated',
                        `${toToggleAction === 'disable' ? 'Disabled' : 'Enabled'} successfully`,
                        'success',
                    )
                },
                onError: (error) => {
                    console.error('Error toggling staff status:', error)
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Staff Status Update Failed',
                        'Failed to update staff status',
                        'danger',
                    )
                },
            },
        )
    }

    const convertRole = (id) => {
        const role = rolesData?.data?.find((item) => item.id === id)
        return role?.attributes?.designation_name
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const handleCancelToggle = () => {
        setEnableConfirmationOpen(false)
        setDisableConfirmationOpen(false)
        setToToggleId('')
        setToToggleAction('enable')
    }

    const hasPagination = (
        payload: unknown,
    ): payload is {
        pagination: { current_page: number; per_page: number; total: number }
    } => {
        //eslint-disable-next-line
        const obj = payload as Record<string, any>
        return !!obj && !!obj.pagination && typeof obj.pagination === 'object'
    }

    const allColumns: ColumnDef<StaffList>[] = useMemo(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center w-full flex justify-center">
                        S/N
                    </span>
                ),
                accessorKey: 'new_id',
                cell: (props) => (
                    <p className="text-center w-full">
                        {props.row.original.new_id}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">IMAGE</p>
                ),
                accessorKey: 'image',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        {props.row.original.image ? (
                            <img
                                src={props.row.original.image}
                                alt="Staff"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                                <span className="text-white text-xs">
                                    {props.row.original.firstname?.charAt(0) ||
                                        'N'}
                                    {props.row.original.surname?.charAt(0) ||
                                        'A'}
                                </span>
                            </div>
                        )}
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[150px]">
                        FIRST NAME
                    </p>
                ),
                accessorKey: 'firstname',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.firstname) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black min-w-[150px] font-bold text-center">
                        LAST NAME
                    </p>
                ),
                accessorKey: 'surname',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.surname) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black min-w-[150px] font-bold text-center">
                        MIDDLE NAME
                    </p>
                ),
                accessorKey: 'middlename',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.middlename) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black min-w-[100px] font-bold text-center">
                        USERNAME
                    </p>
                ),
                accessorKey: 'username',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.username?.toLowerCase() || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ROLE</p>
                ),
                accessorKey: 'role',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original?.designation
                            ? props.row.original.designation
                            : props.row.original.designation_id
                              ? convertRole(props.row.original.designation_id)
                              : 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">STATUS</p>
                ),
                accessorKey: 'status',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                                props.row.original.status === 'active'
                                    ? 'bg-green-100 text-green-800'
                                    : props.row.original.status === 'disabled'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-gray-100 text-gray-800'
                            }`}
                        >
                            {toSentenceCase(props.row.original.status) ||
                                'Unknown'}
                        </span>
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">CLASS</p>
                ),
                accessorKey: 'class_assigned',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.class_assigned || 'N/A'}
                    </p>
                ),
            },

            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        DEPARTMENT
                    </p>
                ),
                accessorKey: 'department',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.department || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">GENDER</p>
                ),
                accessorKey: 'gender',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {toSentenceCase(props.row.original.gender) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        PHONE NO.
                    </p>
                ),
                accessorKey: 'phoneno',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.phoneno ||
                            props.row.original.phone ||
                            'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">EMAIL</p>
                ),
                accessorKey: 'email',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.email || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ADDRESS</p>
                ),
                accessorKey: 'address',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[200px] line-clamp-2">
                        {toSentenceCase(props.row.original.address) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-end">ACTION</p>
                ),
                id: 'action',
                cell: (props) => (
                    <ActionColumn
                        staffStatus={props.row.original.status}
                        onEdit={() => handleEdit(props.row.original)}
                        onDelete={() => handleDelete(props.row.original)}
                        onToggleStatus={() =>
                            handleToggleStatus(props.row.original)
                        }
                    />
                ),
            },
        ],
        [],
    )

    const loginDetailsColumns: ColumnDef<StaffList>[] = useMemo(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center  flex justify-center w-[80px]">
                        S/N
                    </span>
                ),
                minSize: 50,
                accessorKey: 'new_id',
                cell: (props) => (
                    <p className="text-center max-w-[50px] w-full">
                        {props.row.original.new_id}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">IMAGE</p>
                ),
                accessorKey: 'image',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        {props.row.original.image ? (
                            <img
                                src={props.row.original.image}
                                alt="Staff"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center">
                                <span className="text-white text-xs">
                                    {props.row.original.firstname?.charAt(0) ||
                                        'N'}
                                    {props.row.original.surname?.charAt(0) ||
                                        'A'}
                                </span>
                            </div>
                        )}
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        FIRST NAME
                    </p>
                ),
                accessorKey: 'firstname',
                enableSorting: false,
                minSize: 150,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.firstname) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        LAST NAME
                    </p>
                ),
                accessorKey: 'surname',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.surname) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        MIDDLE NAME
                    </p>
                ),
                accessorKey: 'middlename',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.middlename) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ROLE</p>
                ),
                accessorKey: 'role',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original?.designation
                            ? props.row.original.designation
                            : props.row.original.designation_id
                              ? convertRole(props.row.original.designation_id)
                              : 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">CLASS</p>
                ),
                accessorKey: 'class_assigned',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.class_assigned || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">USERNAME</p>
                ),
                accessorKey: 'username',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.username?.toLowerCase() || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">PASSWORD</p>
                ),
                accessorKey: 'pass_word',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.pass_word || 'N/A'}
                    </p>
                ),
            },
        ],
        [],
    )

    const handleSetTableData = (data) => setTableData(data)

    const handlePaginationChange = (page) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
        const query = searchQuery.trim()
        setSearchParams(
            query
                ? `?page=${page}&search=${encodeURIComponent(query)}`
                : `?page=${page}`,
        )
    }

    const handleSelectChange = (value) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
    }

    // const handleRowSelect = (checked: boolean, row: StaffList) => {
    //     console.log('row', row)
    //     if (checked) {
    //         setSelectedRows((prevData) => {
    //             if (!prevData.includes(row.staff_name as string)) {
    //                 return [...prevData, ...[row.staff_name as string]]
    //             }
    //             return prevData
    //         })
    //     } else {
    //         setSelectedRows((prevData) => {
    //             if (prevData.includes(row.staff_name)) {
    //                 return prevData.filter((id) => id !== row.staff_name)
    //             }
    //             return prevData
    //         })
    //     }
    // }

    // const handleAllRowSelect = (checked: boolean, rows: Row<StaffList>[]) => {
    //     console.log('rows', rows)
    //     if (checked) {
    //         const originalRows = rows.map((row) => row.original)
    //         const selectedIds: string[] = []
    //         originalRows.forEach((row) => {
    //             selectedIds.push(row.staff_name)
    //         })
    //         setSelectedRows(selectedIds)
    //     } else {
    //         setSelectedRows([])
    //     }
    // }

    const handleSort = (sort) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    useEffect(() => {
        // Refetch data when component mounts
        refetch()
    }, [location.pathname])

    // const allFetching =
    //     getStaffs.isFetching || postStaffPending || updateStaffPending

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 25,
                query: '',
                sort: { order: '', key: '' },
            })
            setSearchParams('?page=1')
            // Force refetch when component mounts to ensure fresh data
            // refetch()
        }
    }, [])
    // }, [isMounted, setTableData, refetch])

    // Function to check if current user can view staff details based on designation hierarchy
    const canViewStaffDetails = (staffDesignationId: string) => {
        const currentUserDesignationId = currentUser?.designation_id

        // If no current user designation, deny access
        if (!currentUserDesignationId) return false

        // Role IDs: 6=Superadmin, 3=Principal, 2=Account, 1=Admin, 4=Teacher, 7=Student
        const currentUserId = currentUserDesignationId
        const staffId = staffDesignationId

        // Superadmin and Principal can view all staff details
        if (currentUserId === '6' || currentUserId === '3') {
            return true
        }

        // Admin can only view Admin and Teacher details
        if (currentUserId === '1') {
            return staffId === '1' || staffId === '4'
        }

        // For other roles (Account, Teacher), use the original hierarchy logic
        const roleHierarchy = {
            '6': 6, // Superadmin
            '3': 3, // Principal
            '2': 2, // Account
            '1': 1, // Admin
            '4': 4, // Teacher
            '7': 7, // Student
        }

        const currentUserLevel = roleHierarchy[currentUserId] || 0
        const staffLevel = roleHierarchy[staffId] || 0

        return currentUserLevel >= staffLevel
    }

    useEffect(() => {
        if (isMounted.current && staffList) {
            let processedData = cloneDeep(staffList) as StaffList[]

            // Apply filtering and mapping (continuous S/N across pages)
            const pageIndexWithFallback =
                (hasPagination(data)
                    ? data.pagination.current_page
                    : tableData.pageIndex) ?? 1
            const pageSizeWithFallback =
                (hasPagination(data)
                    ? data.pagination.per_page
                    : tableData.pageSize) ?? 25
            const offset = (pageIndexWithFallback - 1) * pageSizeWithFallback

            // Apply role-based filtering for both tabs
            processedData = processedData
                .filter((staff) =>
                    canViewStaffDetails(staff.designation_id?.toString() || ''),
                )
                ?.map((st, i) => {
                    return {
                        ...st,
                        new_id: offset + i + 1,
                    }
                })

            // Apply sorting if sort is specified
            if (tableData.sort?.key && tableData.sort?.order) {
                const key = tableData.sort.key
                const order = tableData.sort.order
                if (key === 'new_id') {
                    processedData.sort((a, b) => {
                        const aValue = a.new_id
                        const bValue = b.new_id
                        if (order === 'desc') {
                            return bValue - aValue
                        }
                        return aValue - bValue
                    })
                }
                // For other sorting keys, you can add more conditions here
            }

            // Apply pagination
            // const paginatedData = paginate(
            //     processedData,
            //     tableData.pageSize ?? 25,
            //     tableData.pageIndex ?? 1,
            // ) as StaffList[]
            setStaffData(processedData)
        }
    }, [
        staffList,
        tableData.sort?.key,
        tableData.sort?.order,
        tableData.query,
        tableData.pageIndex,
        tableData.pageSize,
        filterValue?.value,
        currentUser?.designation_id,
        isMounted,
    ])

    console.log({
        staffData,
        // selectedRows,
        rolesData,
        currentUser,
    })

    return (
        <>
            {/* Tab Buttons */}
            <div className="flex mb-4 border-b border-gray-300">
                <button
                    className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${
                        activeTab === 'all'
                            ? 'border-blue-900 text-blue-900 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => setActiveTab('all')}
                >
                    All
                </button>
                <button
                    className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${
                        activeTab === 'login'
                            ? 'border-blue-900 text-blue-900 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400'
                    }`}
                    onClick={() => setActiveTab('login')}
                >
                    Login Details
                </button>
            </div>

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
                            // className="h-11 px-6 bg-gray-800 hover:bg-gray-900 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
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
                <p className="text-[13px]  text-gray-500 mb-1 mt-[10px]">
                    <span className="font-semibold">NB: </span>Search by First
                    Name, Last Name, Email, Username or Class Assigned.
                </p>
            </div>

            <div className="relative w-full mt-[0px]">
                <DataTable<StaffList>
                    withBorders
                    hasPagination={true}
                    pageSizes={[25]}
                    headerClassName="bg-black/10"
                    columns={
                        activeTab === 'all' ? allColumns : loginDetailsColumns
                    }
                    data={staffData}
                    noData={!allLoading && staffData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total:
                            (hasPagination(data)
                                ? (data.pagination.total as number)
                                : (staffList?.length as number)) ?? 0,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    // onCheckBoxChange={handleRowSelect}
                    // onIndeterminateCheckBoxChange={handleAllRowSelect}
                />
            </div>
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteStaff.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Staff"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this staff member? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: disableStaff.isPending }}
                isOpen={disableConfirmationOpen}
                type="warning"
                title="Disable Staff"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to disable this staff member? They
                    will not be able to access the system until re-enabled.
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: enableStaff.isPending }}
                isOpen={enableConfirmationOpen}
                type="info"
                title="Enable Staff"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to enable this staff member? They will
                    regain access to the system.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default StaffsListTable

const ActionColumn = ({ onEdit, onDelete, onToggleStatus, staffStatus }) => {
    return (
        <div className="flex items-center justify-end gap-5 ">
            <Tooltip
                title={
                    staffStatus === 'active' ? 'Disable Staff' : 'Enable Staff'
                }
            >
                <div
                    className={`text-xl cursor-pointer select-none font-semibold ${
                        staffStatus === 'active'
                            ? 'text-red-600'
                            : 'text-green-600'
                    }`}
                    role="button"
                    onClick={onToggleStatus}
                >
                    {staffStatus === 'active' ? <TbUserX /> : <TbUserCheck />}
                </div>
            </Tooltip>
            <Tooltip title="Edit">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onEdit}
                >
                    <TbPencil />
                </div>
            </Tooltip>

            <Tooltip title="Delete">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onDelete}
                >
                    <TbTrash />
                </div>
            </Tooltip>
        </div>
    )
}
