import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef, Row } from '@/components/shared/DataTable'
import { Button, Input, Tooltip } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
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
import { useLocation, useNavigate } from 'react-router-dom'
import { StudentList } from '../util/constant'
import { useStudents } from '../util/useStudents'

const StudentsListTable = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [searchQuery, setSearchQuery] = useState('')
    const [searchParams, setSearchParams] = useState('')

    const {
        getStudents: { data, refetch, isLoading: getStudentsLoading },
        addStudent: { isPending: postStudentPending },
        updateStudent: { isPending: updateStudentPending },
        tableData,
        setTableData,
        filterValue,
        deleteStudent,
        enableStudentStatus: enableStudent,
        disableStudentStatus: disableStudent,
    } = useStudents(searchParams)

    const { user: currentUser } = useDesignation()
    const studentList = data?.studentList
    // const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [studentData, setStudentData] = useState<StudentList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [enableConfirmationOpen, setEnableConfirmationOpen] = useState(false)
    const [disableConfirmationOpen, setDisableConfirmationOpen] =
        useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [toToggleId, setToToggleId] = useState('')
    const [toToggleAction, setToToggleAction] = useState<'enable' | 'disable'>(
        'enable',
    )
    const [selectedRows, setSelectedRows] = useState<string[]>([])
    const [activeTab, setActiveTab] = useState<'all' | 'alumni' | 'login'>('all')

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
        getStudentsLoading ||
        postStudentPending ||
        updateStudentPending ||
        enableStudent.isPending ||
        disableStudent.isPending

    const handleEdit = (row) => {
        navigate(`/people/students/students/${row.id}`)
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
        deleteStudent.mutate(toDeleteId, {
            onSuccess: () => {
                refetch()
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Student Deleted',
                    'Student deleted successfully',
                    'success',
                )
            },
            onError: () => {
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Student Delete Failed',
                    'Failed to delete student',
                    'danger',
                )
            },
        })
    }

    const handleConfirmToggle = () => {
        const mutation =
            toToggleAction === 'disable' ? disableStudent : enableStudent

        mutation.mutate(
            { student_id: toToggleId },
            {
                onSuccess: () => {
                    refetch()
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Student Status Updated',
                        `${toToggleAction === 'disable' ? 'Disabled' : 'Enabled'} successfully`,
                        'success',
                    )
                },
                onError: (error) => {
                    console.error('Error toggling student status:', error)
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Student Status Update Failed',
                        'Failed to update student status',
                        'danger',
                    )
                },
            },
        )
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

    const allColumns: ColumnDef<StudentList>[] = useMemo(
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
                                alt="Student"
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
                    <p className="text-black font-bold text-center">
                        PHONE NO.
                    </p>
                ),
                accessorKey: 'phone_number',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.phone_number || 'N/A'}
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
                                      : props.row.original.status ===
                                          'graduated'
                                        ? 'bg-blue-100 text-blue-800'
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
                    <p className="text-black font-bold text-center">
                        ADMISSION NO.
                    </p>
                ),
                accessorKey: 'admission_number',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.admission_number || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        PRESENT CLASS
                    </p>
                ),
                accessorKey: 'present_class',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.present_class || 'N/A'}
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
                    <p className="text-center">
                        {toSentenceCase(props.row.original.gender) || 'N/A'}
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
                        studentStatus={props.row.original.status}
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

    const loginDetailsColumns: ColumnDef<StudentList>[] = useMemo(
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
                                alt="Student"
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
                    <p className="text-black font-bold text-center">
                        ADMISSION NO.
                    </p>
                ),
                accessorKey: 'admission_number',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.admission_number || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        PRESENT CLASS
                    </p>
                ),
                accessorKey: 'present_class',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {props.row.original.present_class || 'N/A'}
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
                accessorKey: 'password',
                enableSorting: false,
                cell: () => (
                    <p className="text-center min-w-[100px]">{'12345678'}</p>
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
    }

    const handleSelectChange = (value) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
    }

    const handleRowSelect = (checked: boolean, row: StudentList) => {
        console.log('row', row)
        if (checked) {
            setSelectedRows((prevData) => {
                if (!prevData.includes(row.student_name)) {
                    return [...prevData, ...[row.student_name]]
                }
                return prevData
            })
        } else {
            setSelectedRows((prevData) => {
                if (prevData.includes(row.student_name)) {
                    return prevData.filter((id) => id !== row.student_name)
                }
                return prevData
            })
        }
    }

    const handleAllRowSelect = (checked: boolean, rows: Row<StudentList>[]) => {
        console.log('rows', rows)
        if (checked) {
            const originalRows = rows.map((row) => row.original)
            const selectedIds: string[] = []
            originalRows.forEach((row) => {
                selectedIds.push(row.student_name)
            })
            setSelectedRows(selectedIds)
        } else {
            setSelectedRows([])
        }
    }

    const handleSort = (sort) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    // Refetch data when component mounts or when cache is invalidated
    useEffect(() => {
        // Refetch data when component mounts
        refetch()
    }, [])

    // Refetch data when location changes (returning from edit page)
    useEffect(() => {
        if (location.pathname === '/people/students/students') {
            refetch()
        }
    }, [location.pathname, refetch])

    useEffect(() => {
        const handleFocus = () => {
            refetch()
        }

        const handleVisibilityChange = () => {
            if (!document.hidden) {
                refetch()
            }
        }

        // Refetch when window gains focus (user returns from edit page)
        window.addEventListener('focus', handleFocus)
        document.addEventListener('visibilitychange', handleVisibilityChange)

        return () => {
            window.removeEventListener('focus', handleFocus)
            document.removeEventListener(
                'visibilitychange',
                handleVisibilityChange,
            )
        }
    }, [refetch])

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 20,
                query: '',
                sort: { order: '', key: '' },
            })
        }
    }, [])

    useEffect(() => {
        if (isMounted.current && studentList) {
            let processedData = cloneDeep(studentList)

            // Apply tab-based filtering
            if (activeTab === 'alumni') {
                processedData = processedData?.filter(student => student.status === 'graduated')
            }

            // Apply filtering and mapping
            processedData = processedData?.map((st, i) => {
                return {
                    ...st,
                    new_id: i + 1,
                }
            })

            // Apply sorting if sort is specified
            if (tableData.sort?.key && tableData.sort?.order) {
                const key = tableData.sort.key
                const order = tableData.sort.order
                if (key === 'new_id') {
                    processedData.sort(sortBy(key, order === 'desc'))
                }
            }

            // Apply pagination
            const paginatedData = paginate(
                processedData,
                tableData.pageSize ?? 20,
                tableData.pageIndex ?? 1,
            ) as StudentList[]
            setStudentData(paginatedData)
        }
    }, [
        studentList,
        tableData.sort?.key,
        tableData.sort?.order,
        tableData.query,
        tableData.pageIndex,
        tableData.pageSize,
        filterValue?.value,
        activeTab,
    ])

    console.log({ studentData, selectedRows, currentUser })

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
                        activeTab === 'alumni'
                            ? 'border-blue-900 text-blue-900 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => setActiveTab('alumni')}
                >
                    Alumni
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
                    Name, Last Name, Email, Username, Admission Number or
                    Present Class.
                </p>
            </div>

            <div className="relative w-full mt-[0px]">
                <DataTable<StudentList>
                    withBorders
                    hasPagination={true}
                    pageSizes={[20, 50]}
                    headerClassName="bg-black/10"
                    columns={
                        activeTab === 'login' ? loginDetailsColumns : allColumns
                    }
                    data={studentData}
                    noData={!allLoading && studentData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total: studentList?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    onCheckBoxChange={handleRowSelect}
                    onIndeterminateCheckBoxChange={handleAllRowSelect}
                />
            </div>
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteStudent.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Student"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this student? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: disableStudent.isPending }}
                isOpen={disableConfirmationOpen}
                type="warning"
                title="Disable Student"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to disable this student? They will not
                    be able to access the system until re-enabled.
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: enableStudent.isPending }}
                isOpen={enableConfirmationOpen}
                type="info"
                title="Enable Student"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to enable this student? They will
                    regain access to the system.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default StudentsListTable

const ActionColumn = ({ onEdit, onDelete, onToggleStatus, studentStatus }) => {
    return (
        <div className="flex items-center justify-end gap-5 ">
            <Tooltip
                title={
                    studentStatus === 'active'
                        ? 'Disable Student'
                        : 'Enable Student'
                }
            >
                <div
                    className={`text-xl cursor-pointer select-none font-semibold ${
                        studentStatus === 'active'
                            ? 'text-red-600'
                            : 'text-green-600'
                    }`}
                    role="button"
                    onClick={onToggleStatus}
                >
                    {studentStatus === 'active' ? <TbUserX /> : <TbUserCheck />}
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
