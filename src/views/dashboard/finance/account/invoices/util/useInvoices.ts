import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useInvoiceStore } from './invoiceStore'

export const useInvoices = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useInvoiceStore((state) => state)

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
        queryKey: ['GET_INVOICES', searchParams],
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
                }),
            )

            const filteredInvoice = (id: string) =>
                sorted?.find((invoice) => invoice.id === id)

            // console.log({
            //     invoiceData,
            //     rawData: data,
            //     sorted,
            // })

            return {
                filteredInvoice,
                invoiceList: sorted || [],
            }
        },
    })

    //getPayments
    const getPayments = useQuery({
        ...queryOptions,
        queryKey: ['GET_PAYMENTS', searchParams],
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
                    // total_amount2: `₦${formatNumberWithCommas(
                    //     Number(py?.total_amount),
                    // )}`,
                    // amount_due2: `₦${formatNumberWithCommas(
                    //     Number(py?.amount_due),
                    // )}`,
                    amount_paid:
                        Number(py?.total_amount) - Number(py?.amount_due),
                    // amount_paid2: `₦${formatNumberWithCommas(
                    //     Number(py?.total_amount) - Number(py?.amount_due),
                    // )}`,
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

    useAutoSignOutOn401([
        getInvoices.error,
        getPayments.error,
        registerPayment.error,
        getBanks.error,
    ])

    return {
        getInvoices,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        getPayments,
        registerPayment,
        getBanks,
    }
}
