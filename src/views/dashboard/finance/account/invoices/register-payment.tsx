import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Card, Input, Select } from '@/components/ui'
import Button from '@/components/ui/Button'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCallback, useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { RegisterInvoiceFormData, registerInvoiceSchema } from './util/schemas'
import { useInvoices } from './util/useInvoices'

const RegisterPayment = () => {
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
        registerPayment: {
            isPending: registerPaymentPending,
            mutateAsync: registerPayment,
        },
        getInvoices: {
            data: invoices,
            refetch: refetchInvoices,
            isLoading: loadingInvoices,
        },
        getBanks: { data: allBanks, isLoading: loadingBanks },
    } = useInvoices()

    const banks = allBanks?.newBanks
    const fullBanks = allBanks?.oldBanks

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

    const allLoading =
        registerPaymentPending ||
        loadingPayments ||
        loadingInvoices ||
        loadingBanks

    const invoiceList = invoices?.invoiceList || []

    const [amount, setAmount] = useState('')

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
        navigate('/finance/account/invoices')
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

    let calcAmount: number = 0
    // let calcAmount2: number = 0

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

        await registerPayment(
            {
                body:
                    data.payment_method === 'Physical Cash'
                        ? {
                              student_id: studentData?.student_id,
                              invoice_id: studentData?.id,
                              bank_id: '1111',
                              bank_name: 'none',
                              account_name: 'none',
                              student_fullname: studentData?.fullname,
                              payment_method: data?.payment_method,
                              amount_paid: data?.amount_paid,
                              total_amount: studentData?.total_amount,
                              type: data?.payment_type,
                          }
                        : {
                              student_id: studentData?.student_id,
                              invoice_id: studentData?.id,
                              bank_id: Number(selectedBank?.id),
                              bank_name: selectedBank?.bank_name,
                              account_name: selectedBank?.account_name,
                              student_fullname: studentData?.fullname,
                              payment_method: data?.payment_method,
                              amount_paid: data?.amount_paid,
                              total_amount: studentData?.total_amount,
                              type: data?.payment_type,
                          },
            },
            {
                onSuccess: () => {
                    toastUtil(
                        'Success',
                        'Payment registered successfully!',
                        'success',
                    )
                    refetchPayments()
                    refetchInvoices()
                    navigate('/finance/account/invoices')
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
        if (studentId && invoiceList.length > 0) {
            const student = invoiceList.find(
                (s) => Number(s.student_id) === Number(studentId),
            )
            if (student) {
                const paymentDetails = getPaymentDetails(student.id)

                const ta = Number(student?.total_amount)

                // const totalAmount = ta ? ta : 0

                const amtDue = String(
                    ta - Number(paymentDetails?.amount_paid) || ta,
                )

                student?.fee?.forEach((fi) => {
                    calcAmount = Number(
                        (
                            Number(calcAmount) + Number(fi?.discount_amount)
                        ).toFixed(0),
                    )

                    const dc =
                        paymentDetails &&
                        Array.isArray(paymentDetails) &&
                        paymentDetails.length > 0
                            ? (paymentDetails[paymentDetails.length - 1]
                                  ?.sum_amount ?? 0)
                            : 0

                    const cc = (calcAmount - dc).toString()

                    setAmount(cc)
                })

                setStudentData({ ...student, ...paymentDetails })
                setValue('student_id', parseInt(studentId))
                setValue('invoice_id', parseInt(student.invoice_no))
                setValue('fullname', student.fullname)
                setValue('admission_number', student.admission_number || '')
                setValue('class', student.class || '')
                setValue('term', student.term)
                setValue('session', student.session)
                setValue('campus', student.campus)
                setValue('amount_outstanding', amtDue)
            }
        }
    }, [studentId, invoiceList, setValue, amount])

    console.log({
        paymentsData,
        invoiceList,
        studentId,
        studentData,
        amount,
        banks,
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
                            loading={registerPaymentPending}
                            disabled={registerPaymentPending}
                        >
                            Register Payment
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default RegisterPayment
