import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef, Row } from '@/components/shared/DataTable'
import { Button, Dialog, Input, Select, Tooltip } from '@/components/ui'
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
import { useLocation, useNavigate } from 'react-router-dom'
import { StudentList } from '../util/constant'
import { useStudents } from '../util/useStudents'
import { FaArrowDownUpAcrossLine } from 'react-icons/fa6'
import { useClasses } from '@/views/dashboard/school/school-setup/classes/util/useClasses'

const StudentsListTable = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [searchQuery, setSearchQuery] = useState('')
    const [searchParams, setSearchParams] = useState('')

    const {
        getStudents: { data, refetch, isLoading: getStudentsLoading },
        getStudentByClassName: {
            data: getStudentByClassNameData,
            refetch: getStudentByClassNameRefetch,
            isLoading: getStudentByClassNameLoading,
        },
        addStudent: { isPending: postStudentPending },
        updateStudent: { isPending: updateStudentPending },
        tableData,
        setTableData,
        filterValue,
        deleteStudent,
        enableStudentStatus: enableStudent,
        disableStudentStatus: disableStudent,
        getClasses: { data: classes },
        promoteStudents: {
            mutate: promoteStudents,
            isPending: promoteStudentsPending,
        },
    } = useStudents(searchParams)

    const classOptions =
        classes?.data?.map((c) => ({
            value: c.id,
            label: c.attributes?.class_name,
        })) || []

    // console.log({
    //     classOptions,
    //     classes,
    // })

    const { user: currentUser } = useDesignation()

    const isTeacher = currentUser?.designation_id === '4'

    const allRefetch = isTeacher ? getStudentByClassNameRefetch : refetch
    const allData = isTeacher ? getStudentByClassNameData : data

    const hasPagination = (
        payload: unknown,
    ): payload is {
        pagination: { current_page: number; per_page: number; total: number }
    } => {
        //eslint-disable-next-line
        const obj = payload as Record<string, any>
        return !!obj && !!obj.pagination && typeof obj.pagination === 'object'
    }
    const studentList = allData?.studentList
    // const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [studentData, setStudentData] = useState<StudentList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [moveConfirmationOpen, setMoveConfirmationOpen] = useState(false)
    const [enableConfirmationOpen, setEnableConfirmationOpen] = useState(false)
    const [disableConfirmationOpen, setDisableConfirmationOpen] =
        useState(false)
    const [selectedStudent, setSelectedStudent] = useState<StudentList | null>(
        null,
    )
    const [selectedClass, setSelectedClass] = useState('')
    // const [presentClass, setPresentClass] = useState('')
    const [toDeleteId, setToDeleteId] = useState('')
    const [toToggleId, setToToggleId] = useState('')
    const [toToggleAction, setToToggleAction] = useState<'enable' | 'disable'>(
        'enable',
    )
    const [selectedRows, setSelectedRows] = useState<string[]>([])
    const [activeTab, setActiveTab] = useState<'all' | 'alumni' | 'login'>(
        'all',
    )

    const {
        getStudentByClassName: {
            refetch: getStudentByClassNameRefetch2,
            // isLoading: getStudentByClassNameLoading,
        },
    } = useClasses(selectedStudent?.class)

    // Handle search submission
    const handleSearch = () => {
        const page = tableData?.pageIndex || 1
        if (searchQuery.trim()) {
            setSearchParams(
                `?page=${page}&search=${encodeURIComponent(searchQuery.trim())}`,
            )
        } else {
            setSearchParams(`?page=${page}`)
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
        const page = tableData?.pageIndex || 1
        setSearchParams(`?page=${page}`)
    }

    const handleDelete = (row) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }
    const handleMove = (row) => {
        setMoveConfirmationOpen(true)
        setSelectedStudent(row)
        setToDeleteId(row.id)
        setSelectedClass('')
    }

    const allLoading =
        getStudentsLoading ||
        getStudentByClassNameLoading ||
        postStudentPending ||
        updateStudentPending ||
        enableStudent.isPending ||
        disableStudent.isPending

    const handleEdit = (row) => {
        navigate(`/people/students/students/${row.new_id}`)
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
                allRefetch()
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
                    allRefetch()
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
    const handleCancel2 = () => {
        setMoveConfirmationOpen(false)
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
                        isTeacher={isTeacher}
                        studentStatus={props.row.original.status}
                        onEdit={() => handleEdit(props.row.original)}
                        onDelete={() => handleDelete(props.row.original)}
                        onMove={() => handleMove(props.row.original)}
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

    const promoteHandle = () => {
        promoteStudents(
            {
                class: selectedClass,
                students: [selectedStudent?.id],
            },
            {
                onSuccess: () => {
                    allRefetch()
                    getStudentByClassNameRefetch2()
                    toastUtil(
                        'Student Moved',
                        `${selectedStudent?.firstname} was moved successfully`,
                        'success',
                    )
                    handleCancel2()
                },
                onError: (error) => {
                    toastUtil(
                        'Error',
                        error.message || 'An error occurred',
                        'danger',
                    )
                },
            },
        )
    }

    // Refetch data when component mounts or when cache is invalidated
    useEffect(() => {
        // Refetch data when component mounts
        allRefetch()
    }, [location.pathname])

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
        }
        // allRefetch()
    }, [])

    useEffect(() => {
        if (isMounted.current && studentList) {
            let processedData = cloneDeep(studentList) as StudentList[]

            // Apply tab-based filtering
            if (activeTab === 'alumni') {
                processedData = processedData.filter(
                    (student) => student.status === 'graduated',
                )
            }

            // Apply filtering and mapping (continuous S/N across pages)
            const pageIndexWithFallback = (hasPagination(allData)
                ? allData.pagination.current_page
                : tableData.pageIndex) ?? 1
            const pageSizeWithFallback = (hasPagination(allData)
                ? allData.pagination.per_page
                : tableData.pageSize) ?? 25
            const offset = (pageIndexWithFallback - 1) * pageSizeWithFallback

            processedData = processedData.map((st, i) => {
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
            }

            setStudentData(processedData)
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

    console.log({
        studentData,
        selectedStudent,
        selectedRows,
        currentUser,
        allData,
        toDeleteId,
        // presentClass,
        selectedClass,
        classOptions,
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
                    pageSizes={[25]}
                    headerClassName="bg-black/10"
                    columns={
                        activeTab === 'login' ? loginDetailsColumns : allColumns
                    }
                    data={studentData}
                    noData={!allLoading && studentData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total:
                            (hasPagination(allData)
                                ? (allData.pagination.total as number)
                                : (studentList?.length as number)) ?? 0,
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
            <Dialog
                isOpen={moveConfirmationOpen}
                onClose={handleCancel2}
                onRequestClose={handleCancel2}
            >
                <h5 className="mb-[10px] line-clamp-1">{`Move - ${selectedStudent?.firstname} ${selectedStudent?.middlename} ${selectedStudent?.surname}`}</h5>
                <div className="pb-[10px] pt-[20px]  border-t">
                    <div className="mb-[10px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Present Class
                        </p>
                        <Select
                            defaultValue={{
                                value: selectedStudent?.present_class,
                                label: selectedStudent?.present_class,
                            }}
                            options={classOptions}
                            placeholder="Select Class"
                            isSearchable={false}
                            size="md"
                            className="min-w-full"
                            isDisabled={true}
                        />
                    </div>
                    <div className="mb-[10px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            New Class
                        </p>
                        <Select
                            value={classOptions.find(
                                (opt) => opt.value === selectedClass,
                            )}
                            options={classOptions?.filter(
                                (c) =>
                                    c.label !== selectedStudent?.present_class,
                            )}
                            placeholder="Select Class"
                            isSearchable={false}
                            size="md"
                            className="min-w-full"
                            onChange={(option) =>
                                setSelectedClass(option?.label as string)
                            }
                        />
                    </div>

                    <div className="text-right mt-[30px] ">
                        <Button
                            className="ltr:mr-2 rtl:ml-2"
                            variant="plain"
                            onClick={handleCancel2}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            disabled={promoteStudentsPending || !selectedClass}
                            loading={promoteStudentsPending}
                            onClick={promoteHandle}
                        >
                            Move Student
                        </Button>
                    </div>
                </div>
            </Dialog>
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

const ActionColumn = ({
    onEdit,
    onDelete,
    onMove,
    onToggleStatus,
    studentStatus,
    isTeacher,
}) => {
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
            <Tooltip title="Update">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onEdit}
                >
                    <TbPencil />
                </div>
            </Tooltip>

            {!isTeacher && (
                <Tooltip title="Move">
                    <div
                        className={`text-xl cursor-pointer select-none font-semibold`}
                        role="button"
                        onClick={onMove}
                    >
                        <FaArrowDownUpAcrossLine />
                    </div>
                </Tooltip>
            )}
            {!isTeacher && (
                <Tooltip title="Delete">
                    <div
                        className={`text-xl cursor-pointer select-none font-semibold`}
                        role="button"
                        onClick={onDelete}
                    >
                        <TbTrash />
                    </div>
                </Tooltip>
            )}
        </div>
    )
}
