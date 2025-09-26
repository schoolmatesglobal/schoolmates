import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useInvoiceStore, useInvoiceStore2 } from './invoiceStore'

export const useInvoices = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useInvoiceStore((state) => state)

    const {
        tableData: tableData2,
        setTableData: setTableData2,
        filterValue: filterValue2,
        setFilterValue: setFilterValue2,
    } = useInvoiceStore2((state) => state)

    // getBankList
    const getBanks = useQuery({
        ...queryOptions,
        queryKey: ['GET_BANKS'],
        queryFn: () => apiServices.getBankList(),
        select(data) {
            const bData = data.data?.map((b) => ({
                id: b.id,
                bank_name: b.attributes.bank_name,
                account_name: b.attributes.account_name,
                account_number: b.attributes.account_number,
                opening_balance: b.attributes.opening_balance,
                account_purpose: b.attributes.account_purpose,
            }))
            const sorted = sortArray(bData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const newBanks = sorted?.map((bk) => {
                return {
                    value: `${bk?.bank_name} - ${bk?.account_number} (${bk?.account_name})`,
                    label: `${bk?.bank_name} - ${bk?.account_number} (${bk?.account_name})`,
                }
            })

            return {
                oldBanks: sorted || [],
                newBanks: newBanks || [],
            }
            // return newBanks || []
        },
    })

    // getInvoices
    const getInvoices = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_INVOICES'],
        // queryKey: ['GET_INVOICES', searchParams],
        queryFn: () => apiServices.getInvoices(),
        select(data) {
            const invoiceData =
                data.data?.map((invoice) => {
                    const attributes = invoice.attributes
                    return {
                        ...attributes,
                        id: invoice.id,
                    }
                }) || []

            const sorted = sortArray(invoiceData, 'id', 'desc', 'string')?.map(
                (invoice, i) => ({
                    ...invoice,
                    new_id: i + 1,
                    total_amount:
                        invoice?.fee
                            ?.reduce(
                                (acc, item) =>
                                    Number(acc) + Number(item.discount_amount),
                                0,
                            )
                            ?.toFixed(0) || 0,
                }),
            )

            const filteredInvoice = (id: string) =>
                sorted?.find((invoice) => Number(invoice.id) === Number(id))

            console.log({
                invoiceData,
                rawData: data,
                sorted,
            })

            return {
                filteredInvoice,
                invoiceList: sorted || [],
            }
        },
    })

    //getPayments
    const getPayments = useQuery({
        ...queryOptions,
        queryKey: ['GET_PAYMENTS'],
        // queryKey: ['GET_PAYMENTS', searchParams],
        queryFn: () => apiServices.getPayment(),
        select(data) {
            const pt =
                data?.data?.map((py) => {
                    return {
                        ...py,
                        invoiceId: py?.payment[0]?.invoice_id ?? '',
                        // invoice_no: getInvoiceId(py?.payment[0]?.invoice_id ?? []),
                        total_amount:
                            py?.payment[py?.payment?.length - 1]
                                ?.total_amount ?? '',
                        amount_due:
                            py?.payment[py?.payment?.length - 1]?.amount_due ??
                            '',
                    }
                }) ?? []

            const pt2 = pt?.map((py) => {
                return {
                    ...py,
                    amount_paid: py?.payment?.reduce(
                        (acc, item) => Number(acc) + Number(item.amount_paid),
                        0,
                    ),
                        // Number(py?.total_amount) - Number(py?.amount_due),
                }
            })

            console.log({
                pt2,
                ptData: data,
                pt,
            })

            return pt2 || []
        },
    })

    //make payments
    const registerPayment = useMutation({
        mutationFn: apiServices.postPayment,
    })

    const updatePayment = useMutation({
        mutationFn: apiServices.updatePayment,
    })

    useAutoSignOutOn401([
        getInvoices.error,
        getPayments.error,
        registerPayment.error,
        updatePayment.error,
        getBanks.error,
    ])

    return {
        getInvoices,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        tableData2,
        setTableData2,
        filterValue2,
        setFilterValue2,
        getPayments,
        registerPayment,
        updatePayment,
        getBanks,
    }
}
