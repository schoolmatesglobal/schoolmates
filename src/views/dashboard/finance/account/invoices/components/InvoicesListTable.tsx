import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Button, Input, Tooltip } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import paginate from '@/utils/paginate'
import cloneDeep from 'lodash/cloneDeep'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TbEye, TbPencil, TbSearch } from 'react-icons/tb'
import {
    InvoiceList,
    checkPaymentStatus,
    checkDueDate,
    getPaymentStatusBadge,
    filterInvoicesBySearch,
    filterInvoicesByTab,
    formatNumberWithCommas,
} from '../util/invoiceConstants'
import { useInvoices } from '../util/useInvoices'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import { MdOutlinePayments } from 'react-icons/md'
import classNames from '@/utils/classNames'

dayjs.extend(advancedFormat)

type TabType = 'all' | 'creditors' | 'debtors'

const InvoicesListTable = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const [searchParams, setSearchParams] = useState('')
    const [activeTab, setActiveTab] = useState<TabType>('all')
    const [invoiceData, setInvoiceData] = useState<InvoiceList[]>([])
    const isMounted = useRef(false)

    const {
        getInvoices: { data, isLoading: getInvoicesLoading },
        getPayments: { data: paymentsData, isLoading: paymentsLoading },
        tableData,
        setTableData,
    } = useInvoices()

    const allLoading = paymentsLoading || getInvoicesLoading
    const invoiceList = data?.invoiceList

    // Memoized function to get payment details
    const getPaymentDetails = useCallback(
        (invoiceId: string | number) => {
            if (!paymentsData) return null
            return paymentsData.find(
                (payment) => Number(payment.invoiceId) === Number(invoiceId),
            )
        },
        [paymentsData],
    )

    // Memoized processed invoice data
    const processedInvoices = useMemo((): InvoiceList[] => {
        if (!invoiceList || !Array.isArray(invoiceList)) return []
        //eslint-disable-next-line
        return (invoiceList as any[]).map((invoice) => {
            const paymentDetails = getPaymentDetails(invoice.id)
            // const paymentDetails = paymentsData.find(
            //     (payment) => Number(payment.invoiceId) === Number(invoice.id),
            // )

            const totalAmount = Number(invoice?.total_amount) || 0
            const amountPaid = paymentDetails?.amount_paid
                ? Number(paymentDetails.amount_paid)
                : 0
            const installments = paymentDetails?.payment?.length || 0
            const amountDue =
                Number(invoice?.total_amount) -
                Number(paymentDetails?.amount_paid || 0)

            return {
                ...invoice,
                invoice_status: checkDueDate(invoice.due_date || ''),
                amount_due: amountDue,
                amount_due2: `₦${formatNumberWithCommas(amountDue)}`,
                total_amount: totalAmount.toString(),
                total_amount2: `₦${formatNumberWithCommas(totalAmount)}`,
                amount_paid: amountPaid.toString(),
                amount_paid2: `₦${formatNumberWithCommas(amountPaid)}`,
                payment_status: checkPaymentStatus(amountPaid, totalAmount),
                installments: installments.toString(),
            } as InvoiceList
        })
    }, [invoiceList, getPaymentDetails, paymentsData])

    // Memoized filtered data with updated S/N for each tab
    const filteredData = useMemo((): InvoiceList[] => {
        let filtered: InvoiceList[] = processedInvoices

        // Apply tab filtering
        filtered = filterInvoicesByTab(filtered, activeTab)

        // Apply search filtering
        filtered = filterInvoicesBySearch(filtered, searchParams)

        // Update S/N (new_id) to restart from 1 for each tab
        return filtered.map((invoice, index) => ({
            ...invoice,
            new_id: index + 1,
        }))
    }, [processedInvoices, activeTab, searchParams])

    // Memoized paginated data
    const paginatedData = useMemo((): InvoiceList[] => {
        const sortedData: InvoiceList[] = [...filteredData]

        // Apply sorting if specified
        if (tableData.sort?.key && tableData.sort?.order) {
            const { key, order } = tableData.sort
            if (key === 'new_id') {
                sortedData.sort((a, b) => {
                    const aValue = a.new_id
                    const bValue = b.new_id
                    return order === 'desc' ? bValue - aValue : aValue - bValue
                })
            }
        }

        // Apply pagination
        return paginate(
            sortedData,
            tableData.pageSize ?? 20,
            tableData.pageIndex ?? 1,
        ) as InvoiceList[]
    }, [filteredData, tableData.sort, tableData.pageSize, tableData.pageIndex])

    // Search handlers
    const handleSearch = useCallback(() => {
        if (searchQuery.trim()) {
            setSearchParams(searchQuery.trim())
        } else {
            setSearchParams('')
        }
    }, [searchQuery])

    const handleSearchKeyPress = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter') {
                handleSearch()
            }
        },
        [handleSearch],
    )

    const handleClearSearch = useCallback(() => {
        setSearchQuery('')
        setSearchParams('')
    }, [])

    // Table handlers
    const handleSetTableData = useCallback(
        (data: typeof tableData) => {
            setTableData(data)
        },
        [setTableData],
    )

    const handlePaginationChange = useCallback(
        (page: number) => {
            const newTableData = cloneDeep(tableData)
            newTableData.pageIndex = page
            handleSetTableData(newTableData)
        },
        [tableData, handleSetTableData],
    )

    const handleSelectChange = useCallback(
        (value: number) => {
            const newTableData = cloneDeep(tableData)
            newTableData.pageIndex = 1
            newTableData.pageSize = value
            handleSetTableData(newTableData)
        },
        [tableData, handleSetTableData],
    )

    const handleSort = useCallback(
        (
            sort:
                | { order: '' | 'asc' | 'desc'; key: string | number }
                | undefined,
        ) => {
            const newTableData = cloneDeep(tableData)
            newTableData.sort = sort
            handleSetTableData(newTableData)
        },
        [tableData, handleSetTableData],
    )

    // Tab change handler
    const handleTabChange = useCallback(
        (tab: TabType) => {
            setActiveTab(tab)
            // Reset pagination when changing tabs
            const newTableData = cloneDeep(tableData)
            newTableData.pageIndex = 1
            handleSetTableData(newTableData)
        },
        [tableData, handleSetTableData],
    )

    // Memoized columns definition
    const columns = useMemo<ColumnDef<InvoiceList>[]>(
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
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        INVOICE NO.
                    </p>
                ),
                accessorKey: 'invoice_no',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center  font-mono">
                        {props.row.original.invoice_no || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">NAME</p>
                ),
                accessorKey: 'fullname',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center min-w-[200px]">
                        {toSentenceCase(props.row.original.fullname) || 'N/A'}
                    </p>
                ),
            },

            {
                header: () => (
                    <p className="text-black font-bold text-center">CLASS</p>
                ),
                accessorKey: 'class',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.class || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black whitespace-nowrap font-bold text-center">
                        PAYMENT STATUS
                    </p>
                ),
                accessorKey: 'payment_status',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPaymentStatusBadge(props.row.original.payment_status || '')}`}
                        >
                            {props.row.original.payment_status}
                        </span>
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Invoice Amount
                    </p>
                ),
                accessorKey: 'total_amount2',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.total_amount2 || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Amount Paid
                    </p>
                ),
                accessorKey: 'amount_paid2',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.amount_paid2 || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Amount Due
                    </p>
                ),
                accessorKey: 'amount_due2',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.amount_due2 || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Due Date
                    </p>
                ),
                accessorKey: 'due_date',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {dayjs(props.row.original.due_date).format(
                            'DD-MMM-YYYY',
                        ) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Installments
                    </p>
                ),
                accessorKey: 'installments',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.installments || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        ADMISSION NO.
                    </p>
                ),
                accessorKey: 'admission_number',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.admission_number || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">TERM</p>
                ),
                accessorKey: 'term',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.term || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-end">ACTION</p>
                ),
                id: 'action',
                cell: (props) => (
                    <InvoiceActionColumn row={props.row.original} />
                ),
            },
        ],
        [],
    )

    // Initialize table data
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
    }, [setTableData])

    // Update invoice data when paginated data changes
    useEffect(() => {
        if (isMounted.current) {
            setInvoiceData(paginatedData)
        }
    }, [paginatedData])

    // Force update invoice data when payments data changes to ensure real-time updates
    useEffect(() => {
        if (isMounted.current && paymentsData) {
            // This ensures the table re-renders with fresh data when payments are updated
            setInvoiceData(paginatedData)
        }
    }, [paymentsData, paginatedData])

    console.log({
        invoiceData,
        data,
        paymentsData,
        processedInvoices,
    })

    return (
        <>
            {/* Tab Buttons */}
            <div className="flex mb-4 border-b border-gray-300">
                <TabButton
                    active={activeTab === 'all'}
                    label="All"
                    onClick={() => handleTabChange('all')}
                />
                <TabButton
                    active={activeTab === 'creditors'}
                    label="Creditors"
                    onClick={() => handleTabChange('creditors')}
                />
                <TabButton
                    active={activeTab === 'debtors'}
                    label="Debtors"
                    onClick={() => handleTabChange('debtors')}
                />
            </div>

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
                            <span className="text-gray-700 font-mono bg-white px-2 py-1 rounded border">{`"${searchParams}"`}</span>
                        </div>
                    </div>
                )}
                <p className="text-[13px] text-gray-500 mb-1 mt-[10px]">
                    <span className="font-semibold">NB: </span>Search by Invoice
                    Number, Student Name, Class, Admission Number or Term.
                </p>
            </div>

            <div className="relative w-full mt-[0px]">
                <DataTable<InvoiceList>
                    withBorders
                    hasPagination={true}
                    pageSizes={[20, 50]}
                    headerClassName="bg-black/10"
                    columns={columns}
                    data={invoiceData}
                    noData={!allLoading && invoiceData?.length === 0}
                    loading={allLoading || !isMounted.current}
                    pagingData={{
                        total: filteredData?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                />
            </div>
        </>
    )
}

export default InvoicesListTable

// Tab Button Component
const TabButton = ({
    active,
    onClick,
    label,
}: {
    active: boolean
    onClick: () => void
    label: string
}) => (
    <button
        className={`px-6 py-3 font-semibold text-sm border-b-2 transition-colors ${
            active
                ? 'border-blue-900 text-blue-900 bg-blue-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }`}
        onClick={onClick}
    >
        {label}
    </button>
)

// Action Column Component
const InvoiceActionColumn = ({ row }: { row: InvoiceList }) => {
    const navigate = useNavigate()

    const handleViewInvoice = () => {
        navigate(`/finance/account/invoices/view-invoice/${row.id}`)
    }
    const handleInvoicePayments = () => {
        navigate(`/finance/account/invoices/invoice-payments/${row.id}`)
    }
    const handleRegisterPayment = () => {
        navigate(`/finance/account/invoices/register-payment/${row.student_id}`)
    }

    const madePayment =
        row?.payment_status === 'Fully Paid' ||
        row?.payment_status === 'Partly Paid'

    return (
        <div className="flex items-center justify-end gap-5">
            <Tooltip title="View Invoice">
                <div
                    className="text-xl cursor-pointer select-none font-semibold text-green-600"
                    role="button"
                    onClick={handleViewInvoice}
                >
                    <TbEye />
                </div>
            </Tooltip>
            <Tooltip title="Register Payment">
                <div
                    className="text-xl cursor-pointer select-none font-semibold"
                    role="button"
                    onClick={handleRegisterPayment}
                >
                    <TbPencil />
                </div>
            </Tooltip>
            <Tooltip title={madePayment ? 'View Payments' : 'No Payment Made'}>
                <div
                    className={classNames(
                        `text-xl cursor-pointer select-none font-semibold text-blue-800 flex justify-center items-center `,
                        {
                            'text-gray-600 opacity-50 cursor-not-allowed':
                                !madePayment,
                        },
                    )}
                    role="button"
                    onClick={() => {
                        if (!madePayment) return
                        handleInvoicePayments()
                    }}
                >
                    <MdOutlinePayments />
                </div>
                {/* <div
                    className="text-xl cursor-pointer select-none font-semibold"
                    role="button"
                    onClick={handleInvoicePayments}
                >
                    <MdOutlinePayments />
                </div> */}
            </Tooltip>
        </div>
    )
}
