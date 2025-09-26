import { DataTable } from '@/components/shared'
import { Tooltip } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import paginate from '@/utils/paginate'
import { ColumnDef } from '@tanstack/react-table'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import cloneDeep from 'lodash/cloneDeep'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { TbPencil } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { formatNumberWithCommas, Payment } from '../util/invoiceConstants'
import { useInvoices } from '../util/useInvoices'
// import { Tooltip } from 'react-tooltip'

dayjs.extend(advancedFormat)

const InvoicePaymentsTable = () => {
    const isMounted = useRef(false)

    const { studentId } = useParams<{ studentId: string }>()

    const {
        getInvoices: { data: invoiceData, isLoading: getInvoicesLoading },
        getPayments: { data: paymentsData, isLoading: paymentsLoading },
        tableData2: tableData,
        setTableData2: setTableData,
        // filterValue2: filterValue,
        // setFilterValue2: setFilterValue,
    } = useInvoices()

    const allLoading = paymentsLoading || getInvoicesLoading
    // const allLoading = paymentsLoading
    const invoiceList = invoiceData?.invoiceList

    const [payData, setPayData] = useState<Payment[]>([])

    const handleSetTableData = (data: typeof tableData) => setTableData(data)

    const handlePaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
    }

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = value
        handleSetTableData(newTableData)
    }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    const processedPayments = useMemo(() => {
        if (!paymentsData || !studentId) {
            return []
        }

        const paymentDetails = paymentsData.find(
            (pd) => Number(pd.invoiceId) === Number(studentId),
        )

        const invoiceDetails = invoiceList?.find(
            (invoice) => Number(invoice.id) === Number(studentId),
        )

        if (!paymentDetails || !paymentDetails.payment || !invoiceDetails) {
            return []
        }

        return paymentDetails.payment.map((payment, index) => ({
            ...payment,
            pd_amount_due: paymentDetails.amount_due,
            pd_installment: paymentDetails.payment?.length || 0,
            pd_amount_paid: paymentDetails.amount_paid,
            pd_due_date: invoiceDetails.due_date,
            pd_admission_number: invoiceDetails.admission_number,
            pd_campus: invoiceDetails.campus,
            pd_class: invoiceDetails.class,
            pd_invoiceId: invoiceDetails.id,
            pd_invoice_no: invoiceDetails.invoice_no,
            pd_fullname: invoiceDetails?.fullname,
            pd_student_id: invoiceDetails?.student_id,
            pd_sch_id: invoiceDetails?.sch_id,
            pd_session: invoiceDetails?.session,
            pd_term: invoiceDetails?.term,
            pd_total_amount: invoiceDetails?.total_amount,
            new_id: index + 1,
        }))
    }, [paymentsData, studentId, invoiceList])

    const columns = useMemo<ColumnDef<Payment>[]>(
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
                    <p className="text-black font-bold text-center">
                        FULL NAME
                    </p>
                ),
                accessorKey: 'pd_fullname',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center min-w-[200px] line-clamp-1">
                        {toSentenceCase(props.row.original.pd_fullname) ||
                            'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        PAYMENT DETAILS
                    </p>
                ),
                accessorKey: 'bank_name',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center min-w-[200px] line-clamp-1">
                        {props.row.original.bank_name === 'none'
                            ? `Physical Cash`
                            : toSentenceCase(props.row.original.bank_name) ||
                              'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap ">
                        Amount Paid
                    </p>
                ),
                accessorKey: 'amount_paid',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[120px]">
                        {props.row.original.amount_paid
                            ? `₦${formatNumberWithCommas(Number(props.row.original.amount_paid))}`
                            : 'N/A'}
                    </p>
                ),
            },

            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap">
                        PAYMENT TYPE
                    </p>
                ),
                accessorKey: 'type',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px]">
                        {props.row.original.type || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center whitespace-nowrap">
                        PAYMENT DATE
                    </p>
                ),
                accessorKey: 'typePP',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[100px] whitespace-nowrap">
                        {props.row.original.paid_at
                            ? dayjs(props.row.original.paid_at).format(
                                  'Do MMM. YYYY',
                              )
                            : 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ACTION</p>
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
        }
    }, [])

    useEffect(() => {
        if (isMounted.current && paymentsData) {
            let processedData = [...processedPayments]

            // Apply filtering and mapping
            processedData = processedData.map((st, i) => {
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

            // Apply pagination
            const paginatedData = paginate(
                processedData,
                tableData.pageSize ?? 20,
                tableData.pageIndex ?? 1,
            )
            setPayData(paginatedData)
        }
    }, [
        paymentsData,
        tableData.sort?.key,
        tableData.sort?.order,
        tableData.query,
        tableData.pageIndex,
        tableData.pageSize,
        // filterValue?.value,
    ])

    console.log({
        paymentsData,
        processedPayments,
        invoiceList,
    })

    return (
        <div>
            {/* Search Interface */}
            <div className="my-[20px]"></div>

            <div className="relative w-full mt-[0px]">
                <DataTable<Payment>
                    withBorders
                    hasPagination={true}
                    pageSizes={[20, 50]}
                    headerClassName="bg-black/10"
                    columns={columns}
                    data={payData}
                    noData={!allLoading && payData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total: paymentsData?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                />
            </div>
        </div>
    )
}

export default InvoicePaymentsTable

const InvoiceActionColumn = ({ row }: { row: Payment }) => {
    const navigate = useNavigate()

    const handleEditPayment = () => {
        navigate(`/finance/account/invoices/edit-payment/${row.id}`)
    }

    return (
        <div className="flex items-center justify-center gap-5">
            <Tooltip title="Edit Payment">
                <div
                    className="text-xl cursor-pointer select-none font-semibold"
                    role="button"
                    onClick={handleEditPayment}
                >
                    <TbPencil />
                </div>
            </Tooltip>
        </div>
    )
}
