import { OptionType } from '@/@types/common'

export type InvoiceFee = {
    feetype: string
    amount: string
    discount: string
    discount_amount: string
}

export type InvoiceList = {
    id: string
    student_id: string
    invoice_no: string
    fullname: string
    admission_number?: string
    campus?: string
    class?: string
    payment_status?: 'Fully Paid' | 'Partly Paid' | 'Not Paid'
    term: string
    session?: string
    due_date?: string
    total_amount?: string
    total_amount2?: string
    amount_paid?: string
    amount_paid2?: string
    balance?: string
    amount_due?: string
    amount_due2?: string
    //eslint-disable-next-line
    payment?: any
    invoice_status?: string
    fee: InvoiceFee[]
    new_id: number
    notation: number
    installments?: string
}

export type Payment = {
    new_id?: number
    account_name: string
    amount_due: string
    amount_paid: string
    bank_id: number
    bank_name: string
    id: number
    invoice_id: number
    paid_at: string
    payment_method: string
    status: string
    total_amount: string
    type: string
    pd_amount_due?: string
    pd_amount_paid?: string
    pd_campus?: string
    pd_class?: string
    pd_invoiceId?: string
    pd_admission_number?: string
    pd_due_date?: string
    pd_invoice_no?: string
    pd_fullname?: string
    pd_student_id?: string
    pd_sch_id?: string
    pd_session?: string
    pd_term?: string
    pd_total_amount?: string
    pd_installment?: number
}

export type InvoicePaymentsList = {
    amount_due?: string
    amount_paid?: number
    campus?: string
    class_name?: string
    invoiceId?: number
    payment?: Payment[]
    sch_id?: string
    session?: string
    student_fullname?: string
    student_id?: number
    term?: string
    total_amount?: string
}

export const invoiceFilterOptions: OptionType[] = [
    { value: 'invoice_no', label: 'Invoice Number' },
    { value: 'student_name', label: 'Student Name' },
    { value: 'admission_number', label: 'Admission Number' },
    { value: 'present_class', label: 'Class' },
    { value: 'payment_status', label: 'Payment Status' },
    { value: 'term', label: 'Term' },
]

export const paymentStatusOptions: OptionType[] = [
    { value: 'all', label: 'All' },
    { value: 'Fully Paid', label: 'Fully Paid' },
    { value: 'Partly Paid', label: 'Partly Paid' },
    { value: 'Not Paid', label: 'Not Paid' },
]

export const formatNumberWithCommas = (number: number) => {
    // Convert the number to a string
    const numberString = number.toString()

    // Use regular expression to add commas
    const formattedNumber = numberString?.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

    return formattedNumber
}

// Utility function to check payment status
export const checkPaymentStatus = (
    amountPaid: number | string,
    totalAmount: number | string,
): 'Fully Paid' | 'Partly Paid' | 'Not Paid' => {
    const paid = Number(amountPaid) || 0
    const total = Number(totalAmount) || 0

    if (paid === 0) {
        return 'Not Paid'
    } else if (paid >= total) {
        return 'Fully Paid'
    } else {
        return 'Partly Paid'
    }
}

// Utility function to check due date status
export const checkDueDate = (inputDate: string): 'Due' | 'Not Due' => {
    if (!inputDate) return 'Not Due'

    const inputDateObj = new Date(inputDate)
    const currentDateObj = new Date()

    return inputDateObj >= currentDateObj ? 'Due' : 'Not Due'
}

// Utility function to get payment status badge styling
export const getPaymentStatusBadge = (status: string): string => {
    switch (status) {
        case 'Fully Paid':
            return 'bg-green-100 text-green-800 border-green-200'
        case 'Partly Paid':
            return 'bg-yellow-100 text-yellow-800 border-yellow-200'
        case 'Not Paid':
            return 'bg-red-100 text-red-800 border-red-200'
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200'
    }
}

// Utility function to filter invoices by search term
export const filterInvoicesBySearch = (
    invoices: InvoiceList[],
    searchTerm: string,
): InvoiceList[] => {
    if (!searchTerm) return invoices

    const searchLower = searchTerm.toLowerCase()
    return invoices.filter(
        (invoice) =>
            invoice.invoice_no?.toLowerCase().includes(searchLower) ||
            invoice.fullname?.toLowerCase().includes(searchLower) ||
            invoice.admission_number?.toLowerCase().includes(searchLower) ||
            invoice.class?.toLowerCase().includes(searchLower) ||
            invoice.payment_status?.toLowerCase().includes(searchLower) ||
            invoice.term?.toLowerCase().includes(searchLower),
    )
}

// Utility function to filter invoices by tab
export const filterInvoicesByTab = (
    invoices: InvoiceList[],
    activeTab: 'all' | 'creditors' | 'debtors',
): InvoiceList[] => {
    switch (activeTab) {
        case 'creditors':
            // Creditors: Those who have made payments (Fully Paid or Partly Paid)
            return invoices.filter(
                (invoice) =>
                    invoice.payment_status === 'Fully Paid' ||
                    invoice.payment_status === 'Partly Paid',
            )
        case 'debtors':
            // Debtors: Those who owe money (Not Paid only)
            return invoices.filter(
                (invoice) => invoice.payment_status === 'Not Paid',
            )
        case 'all':
        default:
            return invoices
    }
}
