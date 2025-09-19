import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { sortArray } from '@/utils/logics'
import { useQuery } from '@tanstack/react-query'
import { useInvoiceStore } from './invoiceStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { formatNumberWithCommas } from './invoiceConstants'

export const useInvoices = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useInvoiceStore((state) => state)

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
        queryKey: ['GET_PAYMENTS'],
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
                        // amount_paid:
                        //   Number(py?.payment[py?.payment?.length - 1]?.total_amount) -
                        //   Number(py?.payment[py?.payment?.length - 1]?.amount_due),

                        // amount_due:
                        //   `₦${apiServices.formatNumberWithCommas(
                        //     py?.payment[py?.payment?.length - 1]?.amount_due?.toString()
                        //   )}` ?? "",
                        amount_due:
                            py?.payment[py?.payment?.length - 1]?.amount_due ??
                            '',
                    }
                }) ?? []

            const pt2 = pt?.map((py) => {
                return {
                    ...py,
                    total_amount2: `₦${formatNumberWithCommas(
                        Number(py?.total_amount),
                    )}`,
                    amount_due2: `₦${formatNumberWithCommas(
                        Number(py?.amount_due),
                    )}`,
                    amount_paid:
                        Number(py?.total_amount) - Number(py?.amount_due),
                    amount_paid2: `₦${formatNumberWithCommas(
                        Number(py?.total_amount) - Number(py?.amount_due),
                    )}`,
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

    useAutoSignOutOn401([getInvoices.error, getPayments.error])

    return {
        getInvoices,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        getPayments,
    }
}
