import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Card, Input, Select } from '@/components/ui'
import Button from '@/components/ui/Button'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { RegisterInvoiceFormData, registerInvoiceSchema } from './util/schemas'
import { useInvoices } from './util/useInvoices'

const EditPayment = () => {
    const navigate = useNavigate()

    const { studentId } = useParams<{ studentId: string }>()

    //eslint-disable-next-line
    const [studentData, setStudentData] = useState<any>(null)

    const {
        getPayments: {
            data: paymentsData,
            isLoading: loadingPayments,
            refetch: refetchPayments,
        },
        // registerPayment: {
        //     isPending: registerPaymentPending,
        //     mutateAsync: registerPayment,
        // },
        getInvoices: {
            data: invoices,
            refetch: refetchInvoices,
            isLoading: loadingInvoices,
        },
        updatePayment: {
            isPending: updatePaymentPending,
            mutateAsync: updatePayment,
        },
        getBanks: { data: allBanks, isLoading: loadingBanks },
    } = useInvoices()

    const banks = allBanks?.newBanks
    const fullBanks = allBanks?.oldBanks

    // Memoized function to get payment details
    // const getPaymentDetails = useCallback(
    //     (invoiceId: string | number) => {
    //         if (!paymentsData) return null
    //         return paymentsData.find(
    //             (payment) => Number(payment.invoiceId) === Number(invoiceId),
    //         )
    //     },
    //     [paymentsData],
    // )

    const payments = useMemo(() => {
        return paymentsData?.flatMap((pd) => pd.payment || []) || []
    }, [paymentsData])

    const allLoading =
        updatePaymentPending ||
        loadingPayments ||
        loadingInvoices ||
        loadingBanks

    const invoiceList = invoices?.invoiceList || []

    // const [amount, setAmount] = useState('')

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        watch,
    } = useForm<RegisterInvoiceFormData>({
        resolver: zodResolver(registerInvoiceSchema),
        defaultValues: {
            student_id: 0,
            fullname: '',
            admission_number: '',
            class: '',
            term: '',
            session: '',
            amount_outstanding: '',
            amount_paid: '',
            bank_name: '',
            payment_method: '',
            payment_type: '',
        },
    })

    const handleBack = () => {
        navigate(-1)
        // navigate('/finance/account/invoices')
    }

    const renderInputField = (
        name: keyof RegisterInvoiceFormData,
        label: string,
        placeholder: string,
        readOnly?: boolean,
        type: string = 'text',
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={allLoading}>
                        <Input
                            type={type}
                            placeholder={placeholder}
                            value={field.value as string}
                            className={classNames({
                                'bg-gray-100': readOnly,
                            })}
                            invalid={!!errors[name]}
                            readOnly={readOnly}
                            onChange={(e) => {
                                const value = e.target.value
                                // For number inputs, only allow numeric values
                                if (type === 'number') {
                                    // Allow empty string, numbers, and decimal point
                                    if (
                                        value === '' ||
                                        /^\d*\.?\d*$/.test(value)
                                    ) {
                                        field.onChange(value)
                                    }
                                } else {
                                    field.onChange(value)
                                }
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    const renderSelectField = (
        name: keyof RegisterInvoiceFormData,
        label: string,
        placeholder: string,
        options: { value: string; label: string }[],
        loading?: boolean,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={allLoading}>
                        <Select
                            isSearchable={false}
                            placeholder={placeholder}
                            value={options.find(
                                (option) => option.value === field.value,
                            )}
                            invalid={!!errors[name]}
                            options={options}
                            isDisabled={loading}
                            onChange={(option) => {
                                field.onChange(option?.value || '')
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    const paymentTypeOptions = [
        { value: 'complete-payment', label: 'Complete Payment' },
        { value: 'part-payment', label: 'Part Payment' },
    ]
    const paymentMethodOptions = [
        { value: 'Bank Deposit', label: 'Bank Deposit' },
        { value: 'Bank Transfer', label: 'Bank Transfer' },
        { value: 'Physical Cash', label: 'Physical Cash' },
    ]

    // let calcAmount: number = 0
    // let calcAmount2: number = 0

    // const currentPayment = paymentsData?.find(
    //     (payment) => Number(payment.invoiceId) === Number(studentData?.id),
    // )

    const handleFormSubmit = async (data: RegisterInvoiceFormData) => {
        if (Number(data?.amount_outstanding) === 0) {
            toastUtil(
                'Payment is completed',
                'There is no Outstanding Payment',
                'info',
            )
            return
        }

        if (Number(data?.amount_paid) > Number(data?.amount_outstanding)) {
            toastUtil(
                'Warning',
                'Amount paid should be less than or equal to Outstanding Amount',
                'warning',
            )
            return
        }

        const selectedBank = fullBanks?.find((bk) =>
            data?.bank_name?.includes(bk?.account_number),
        )

        console.log({
            selectedBank,
            fullBanks,
        })

        const body =
            data.payment_method === 'Physical Cash'
                ? {
                      bank_id: '1111',
                      bank_name: 'none',
                      account_name: 'none',
                      payment_method: data?.payment_method,
                      amount_paid: data?.amount_paid,
                      type: data?.payment_type,
                  }
                : {
                      bank_id: Number(selectedBank?.id),
                      bank_name: selectedBank?.bank_name,
                      account_name: selectedBank?.account_name,
                      payment_method: data?.payment_method,
                      amount_paid: data?.amount_paid,
                      type: data?.payment_type,
                  }

        await updatePayment(
            {
                id: studentData?.pt_id,
                ...body,
            },
            {
                onSuccess: () => {
                    toastUtil(
                        'Success',
                        'Payment updated successfully!',
                        'success',
                    )
                    refetchPayments()
                    refetchInvoices()
                    // navigate(-1)
                    navigate(
                        `/finance/account/invoices/invoice-payments/${studentData?.id}`,
                    )
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onError: (error: any) => {
                    const errorRsp =
                        error?.response?.data?.message ||
                        error?.message ||
                        'Unknown error occurred'

                    console.log({
                        errorRsp,
                    })

                    toastUtil(
                        `${errorRsp === 'Invoice already created' ? 'Error' : 'Error'}`,
                        `${errorRsp === 'Invoice already created' ? errorRsp : 'Failed to update payment'}`,
                        // 'Academic period update failed',
                        `${errorRsp === 'Invoice already created' ? 'danger' : 'danger'}`,
                        // 'danger',
                    )
                },
            },
        )
    }

    useEffect(() => {
        if (studentId && invoiceList.length > 0 && payments?.length > 0) {
            const pt = payments?.find(
                (p) => Number(p?.id) === Number(studentId),
            )

            const invoice = invoiceList.find(
                (s) => Number(s.id) === Number(pt?.invoice_id),
            )

            const ptt = paymentsData?.find(
                (p) => Number(p.invoiceId) === Number(pt?.invoice_id),
            )

            if (invoice && pt) {
                // const paymentDetails = getPaymentDetails(pt?.invoice_id)

                const ta = Number(invoice?.total_amount)

                const sb = banks?.find(
                    (bk) =>
                        bk?.label?.includes(pt?.bank_name) &&
                        bk?.label?.includes(pt?.account_name),
                )

                // const totalAmount = ta ? ta : 0

                const amtDue = String(ta - Number(ptt?.amount_paid) || ta)

                setStudentData({
                    ...invoice,
                    pt_account_name: pt?.account_name,
                    pt_amount_due: pt?.amount_due,
                    pt_amount_paid: pt?.amount_paid,
                    pt_bank_id: pt?.bank_id,
                    pt_bank_name: pt?.bank_name,
                    pt_id: pt?.id,
                    pt_paid_at: pt?.paid_at,
                    pt_payment_method: pt?.payment_method,
                    pt_type: pt?.type,
                    pt_total_amount: pt?.total_amount,
                })
                setValue('student_id', parseInt(invoice?.student_id))
                setValue('invoice_id', parseInt(invoice.invoice_no))
                setValue('fullname', invoice.fullname)
                setValue('admission_number', invoice.admission_number || '')
                setValue('class', invoice.class || '')
                setValue('term', invoice.term)
                setValue('session', invoice.session)
                setValue('campus', invoice.campus)
                setValue('amount_outstanding', amtDue)
                setValue('amount_paid', pt?.amount_paid || '')
                setValue('payment_method', pt?.payment_method || '')
                setValue('payment_type', pt?.type || '')
                setValue('bank_name', sb?.value || '')
            }
        }
    }, [studentId, invoiceList, paymentsData])

    console.log({
        paymentsData,
        invoiceList,
        studentId,
        studentData,
        // amount,
        banks,
        payments,
        fullBanks,
        // pt,
    })

    return (
        <form className="" onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card>
                    <div className="space-y-8">
                        {/* Student Information Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">
                                Student Information
                            </h3>
                            {/* row 1 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-[20px]">
                                {renderInputField(
                                    'student_id',
                                    'Student ID*',
                                    'Student ID',
                                    true,
                                )}
                                {renderInputField(
                                    'invoice_id',
                                    'Invoice ID*',
                                    'Invoice ID',
                                    true,
                                )}
                                {renderInputField(
                                    'fullname',
                                    'Full Name*',
                                    'Full Name',
                                    true,
                                )}

                                {renderInputField(
                                    'admission_number',
                                    'Admission Number*',
                                    'Admission Number',
                                    true,
                                )}
                            </div>
                            {/* row 2 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                                {renderInputField(
                                    'class',
                                    'Class*',
                                    'Class',
                                    true,
                                )}
                                {renderInputField(
                                    'campus',
                                    'Campus*',
                                    'Campus',
                                    true,
                                )}

                                {renderInputField(
                                    'term',
                                    'Term*',
                                    'Term',
                                    true,
                                )}
                                {renderInputField(
                                    'session',
                                    'Session*',
                                    'Session',
                                    true,
                                )}
                            </div>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-bold mb-4">
                                Invoice Information
                            </h3>
                            {/* row 1 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-[20px]">
                                {renderInputField(
                                    'amount_outstanding',
                                    'Outstanding Amount (₦)*',
                                    'Outstanding Amount',
                                    true,
                                )}
                                {renderInputField(
                                    'amount_paid',
                                    'Amount Paid (₦)*',
                                    'Amount Paid',
                                    false,
                                    'number',
                                )}
                                {renderSelectField(
                                    'payment_method',
                                    'Payment Method*',
                                    'Select Payment Method',
                                    paymentMethodOptions,
                                )}
                                {renderSelectField(
                                    'payment_type',
                                    'Payment Type*',
                                    'Select Payment Type',
                                    paymentTypeOptions,
                                )}
                                {watch('payment_method') !== 'Physical Cash' &&
                                    renderSelectField(
                                        'bank_name',
                                        'Bank Name*',
                                        'Select Bank Name',
                                        banks || [],
                                    )}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
                <div className="flex items-center justify-between px-4 md:px-8">
                    <Button
                        className="ltr:mr-3 rtl:ml-3"
                        type="button"
                        variant="default"
                        icon={<TbArrowNarrowLeft />}
                        onClick={handleBack}
                    >
                        Back
                    </Button>
                    <div className="flex items-center">
                        <Button
                            variant="solid"
                            type="submit"
                            className="w-fit md:min-w-[200px]"
                            loading={updatePaymentPending}
                            disabled={updatePaymentPending}
                        >
                            Update Payment
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default EditPayment
