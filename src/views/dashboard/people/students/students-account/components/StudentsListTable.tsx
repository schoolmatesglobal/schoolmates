import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Button, Input, Tooltip } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TbEye, TbPencil, TbPlus, TbSearch } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { StudentList } from '../util/constant'
import { useStudents } from '../util/useStudents'
import { useInvoices } from '@/views/dashboard/finance/account/invoices/util/useInvoices'

// Type guard: checks if an object contains pagination metadata
const hasPagination = (
    //eslint-disable-next-line
    obj: any,
): obj is {
    pagination: { current_page: number; per_page: number; total: number }
} => {
    return (
        obj &&
        typeof obj === 'object' &&
        'pagination' in obj &&
        obj.pagination &&
        //eslint-disable-next-line
        typeof (obj as any).pagination.current_page === 'number'
    )
}

const StudentsListTable = () => {
    // const navigate = useNavigate()
    // const location = useLocation()
    const [searchQuery, setSearchQuery] = useState('')
    const [searchParams, setSearchParams] = useState('')

    const {
        getStudents: {
            data,
            // refetch,
            isLoading: getStudentsLoading,
        },
        getStudentByClassName: {
            data: getStudentByClassNameData,
            // refetch: getStudentByClassNameRefetch,
            isLoading: getStudentByClassNameLoading,
        },
        // getInvoices: { data: invoicesData, isLoading: getInvoicesLoading },
        tableData,
        setTableData,
        filterValue,
    } = useStudents(searchParams)

    const {
        getInvoices: { data: invoicesData, isLoading: getInvoicesLoading },
        // getPayments: { refetch: refetchPayments },
    } = useInvoices()

    const { user: currentUser } = useDesignation()

    const isTeacher = currentUser?.designation_id === '4'

    const allData = isTeacher ? getStudentByClassNameData : data

    const studentList = allData?.studentList
    const invoiceList = invoicesData?.invoiceList
    const isMounted = useRef(false)
    const [studentData, setStudentData] = useState<StudentList[]>([])
    const [activeTab] = useState<'all' | 'creditors' | 'debtors'>('all')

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

    const allLoading =
        getStudentsLoading || getStudentByClassNameLoading || getInvoicesLoading

    const handleSetTableData = (data: typeof tableData) => setTableData(data)

    const handlePaginationChange = (page: number) => {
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

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
        const query = searchQuery.trim()
        setSearchParams(
            query
                ? `?page=1&search=${encodeURIComponent(query)}`
                : `?page=1`,
        )
    }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    // const getInvoiceDetails = useCallback(
    //     (studentId: string | number) => {
    //         if (!invoiceList) return null
    //         return invoiceList.find(
    //             (invoice) => Number(invoice.student_id) === Number(studentId),
    //         )
    //     },
    //     [invoiceList],
    // )

    const processedStudents = useMemo(() => {
        if (
            !studentList ||
            !Array.isArray(studentList) ||
            !invoiceList ||
            !Array.isArray(invoiceList)
        )
            return []
        return studentList?.map((student) => {
            // const invoiceDetails = invoicesData?.filteredInvoice(student?.id)
            const invoiceDetails = invoiceList?.find(
                (invoice) => Number(invoice.student_id) === Number(student.id),
            )

            return {
                ...student,
                inv_due_date: invoiceDetails?.due_date || '',
                inv_fee: invoiceDetails?.fee || [],
                inv_invoice_no: invoiceDetails?.invoice_no || '',
                inv_id: invoiceDetails?.id || '',
            }
        })
    }, [studentList, invoiceList])

    const getInvoiceStatusBadge = (status: boolean): string => {
        switch (status) {
            case true:
                return 'bg-green-100 text-green-800 border-green-200'
            case false:
                return 'bg-red-100 text-red-800 border-red-200'
        }
    }

    const allColumns = useMemo<ColumnDef<StudentList>[]>(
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
                    <p className="text-black whitespace-nowrap font-bold text-center">
                        INVOICE STATUS
                    </p>
                ),
                accessorKey: 'inv_invoice_no',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getInvoiceStatusBadge(Boolean(props.row.original.inv_invoice_no))}`}
                        >
                            {props.row.original.inv_invoice_no
                                ? 'Created'
                                : 'Not Created'}
                        </span>
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-end whitespace-nowrap">
                        INVOICE ACTION
                    </p>
                ),
                id: 'action',
                cell: (props) => (
                    <InvoiceActionColumn row={props.row.original} />
                ),
            },
        ],
        [],
    )

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 20,
                query: '',
                sort: { order: '', key: '' },
            })
            setSearchParams('?page=1')
        }
    }, [])

    useEffect(() => {
        if (isMounted.current && studentList) {
            let processedData = [...processedStudents]

            // Filter based on active tab (for now, all tabs show the same data)
            if (activeTab === 'creditors') {
                // Future implementation for creditors filter
                // processedData = processedData
            } else if (activeTab === 'debtors') {
                // Future implementation for debtors filter
                // processedData = processedData
            }

            // Apply filtering and mapping
            processedData = processedData.map((st, i) => {
                const pageFromServer = hasPagination(allData)
                    ? allData.pagination.current_page
                    : undefined
                const sizeFromServer = hasPagination(allData)
                    ? allData.pagination.per_page
                    : undefined
                const pageIndexWithFallback =
                    pageFromServer ?? tableData.pageIndex ?? 1
                const pageSizeWithFallback =
                    sizeFromServer ?? tableData.pageSize ?? 20
                const offset = (pageIndexWithFallback - 1) * pageSizeWithFallback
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

            // Server-side pagination; table receives the current page from the server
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
        currentUser,
        allData,
        studentList,
        processedStudents,
        invoiceList,
    })

    return (
        <>
            {/* Tab Buttons */}
            {/* <div className="flex mb-4 border-b border-gray-300">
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
                        activeTab === 'creditors'
                            ? 'border-blue-900 text-blue-900 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => setActiveTab('creditors')}
                >
                    Creditors
                </button>
                <button
                    className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${
                        activeTab === 'debtors'
                            ? 'border-blue-900 text-blue-900 bg-blue-50'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-400'
                    }`}
                    onClick={() => setActiveTab('debtors')}
                >
                    Debtors
                </button>
            </div> */}

            {/* Search Interface */}
            <div className="my-[20px]">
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
                    columns={allColumns}
                    data={studentData}
                    noData={!allLoading && studentData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total: hasPagination(allData)
                            ? allData.pagination.total
                            : ((studentList?.length as number) || 0),
                        pageIndex: (hasPagination(allData)
                            ? allData.pagination.current_page
                            : (tableData?.pageIndex as number)) as number,
                        pageSize: (hasPagination(allData)
                            ? allData.pagination.per_page
                            : (tableData?.pageSize as number)) as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                />
            </div>
        </>
    )
}

export default StudentsListTable

const InvoiceActionColumn = ({ row }: { row: StudentList }) => {
    const navigate = useNavigate()

    const handleCreateInvoice = () => {
        navigate(`/people/students/students-account/invoice-create/${row.id}`)
    }

    const handleEditInvoice = () => {
        navigate(`/people/students/students-account/invoice-edit/${row.id}`)
    }

    const handleViewInvoice = () => {
        navigate(`/finance/account/invoices/view-invoice/${row.inv_id}`)
    }

    return (
        <div className="flex items-center justify-center gap-5 ">
            <Tooltip
                title={
                    row?.inv_invoice_no ? 'Invoice Created' : 'Create Invoice'
                }
            >
                <div
                    className={classNames(
                        `text-xl cursor-pointer select-none font-semibold text-blue-800 flex justify-center items-center `,
                        {
                            'text-gray-600 opacity-50 cursor-not-allowed':
                                row?.inv_invoice_no,
                        },
                    )}
                    role="button"
                    onClick={() => {
                        if (row?.inv_invoice_no) return
                        handleCreateInvoice()
                    }}
                >
                    <TbPlus />
                </div>
            </Tooltip>
            <Tooltip
                title={
                    row?.inv_invoice_no ? 'View Invoice' : 'No Invoice Created'
                }
            >
                <div
                    className={classNames(
                        `text-xl cursor-pointer select-none font-semibold text-blue-800 flex justify-center items-center `,
                        {
                            'text-gray-600 opacity-50 cursor-not-allowed':
                                !row?.inv_invoice_no,
                        },
                    )}
                    role="button"
                    // onClick={handleEditInvoice}
                    onClick={() => {
                        if (!row?.inv_invoice_no) return
                        handleViewInvoice()
                    }}
                >
                    <TbEye />
                </div>
            </Tooltip>
            <Tooltip
                title={
                    row?.inv_invoice_no ? 'Edit Invoice' : 'No Invoice Created'
                }
            >
                <div
                    className={classNames(
                        `text-xl cursor-pointer select-none font-semibold text-blue-800 flex justify-center items-center `,
                        {
                            'text-gray-600 opacity-50 cursor-not-allowed':
                                !row?.inv_invoice_no,
                        },
                    )}
                    role="button"
                    // onClick={handleEditInvoice}
                    onClick={() => {
                        if (!row?.inv_invoice_no) return
                        handleEditInvoice()
                    }}
                >
                    <TbPencil />
                </div>
            </Tooltip>
        </div>
    )
}
