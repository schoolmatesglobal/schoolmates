import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useInvoices } from '@/views/dashboard/finance/account/invoices/util/useInvoices'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbPlus, TbTrash } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { InvoiceFormData, invoiceSchema } from './util/schemas'
import { useStudents } from './util/useStudents'
import { toSentenceCase } from '@/utils/logics'

const InvoiceEditPage = () => {
    const navigate = useNavigate()
    const { studentId } = useParams<{ studentId: string }>()
    //eslint-disable-next-line
    const [studentData, setStudentData] = useState<any>(null)

    // State for the new fee input row
    const [newFeeInput, setNewFeeInput] = useState({
        feetype: '',
        amount: '',
        discount: '0',
        discount_amount: '',
    })

    const {
        getStudents: {
            data: studentsData,
            isLoading: studentsLoading,
            refetch: refetchStudents,
        },
        getFees: { data: feesData, isLoading: feesLoading },
        // postInvoice: {
        //     isPending: postInvoicePending,
        //     mutateAsync: postInvoice,
        // },
        updateInvoice: {
            isPending: updateInvoicePending,
            mutateAsync: updateInvoice,
        },
        // getInvoices: { data: invoicesData, refetch: refetchInvoices },
    } = useStudents()

    const {
        getInvoices: { data: invoicesData, refetch: refetchInvoices },
        getPayments: { refetch: refetchPayments },
    } = useInvoices()

    const studentList = studentsData?.studentList || []
    const feeOptions = feesData?.feeOptions || []
    const invoiceList = invoicesData?.invoiceList || []

    const currentInvoice = invoiceList.find(
        (s) => Number(s.student_id) === Number(studentId),
    )

    // const currentStudent = studentsData?.filteredStudent(studentId) || {}

    const allLoading = studentsLoading || feesLoading || updateInvoicePending

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        watch,
    } = useForm<InvoiceFormData>({
        resolver: zodResolver(invoiceSchema),
        defaultValues: {
            student_id: 0,
            fullname: '',
            admission_number: '',
            class: '',
            due_date: '',
            fee: [],
        },
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'fee',
    })

    const watchedFees = watch('fee')

    // Filter out already selected fee types from dropdown options
    const availableFeeOptions = feeOptions.filter((option) => {
        // Get all currently selected fee types from existing fees
        const selectedFeeTypes = watchedFees
            .map((fee) => fee.feetype)
            .filter(Boolean)
        // Exclude fee types that are already selected
        return !selectedFeeTypes.includes(option.value)
    })

    // Calculate discount amount when amount or discount changes
    useEffect(() => {
        watchedFees.forEach((fee, index) => {
            if (fee.amount) {
                const amount = parseFloat(fee.amount) || 0
                const discount = parseFloat(fee.discount) || 0
                const discountAmount = amount - (amount * discount) / 100
                setValue(
                    `fee.${index}.discount_amount`,
                    discountAmount.toFixed(2),
                )
            } else {
                setValue(`fee.${index}.discount_amount`, '')
            }
        })
    }, [watchedFees, setValue])

    // Calculate discount amount for new fee input
    useEffect(() => {
        if (newFeeInput.amount) {
            const amount = parseFloat(newFeeInput.amount) || 0
            const discount = parseFloat(newFeeInput.discount) || 0
            const discountAmount = amount - (amount * discount) / 100
            setNewFeeInput((prev) => ({
                ...prev,
                discount_amount: discountAmount.toFixed(2),
            }))
        } else {
            setNewFeeInput((prev) => ({
                ...prev,
                discount_amount: '',
            }))
        }
    }, [newFeeInput.amount, newFeeInput.discount])

    // Load student data when component mounts
    useEffect(() => {
        if (studentId && studentList.length > 0) {
            const student = studentList.find(
                (s) => Number(s.id) === Number(studentId),
            )
            if (student) {
                setStudentData(student)
                setValue('student_id', parseInt(studentId))
                setValue(
                    'fullname',
                    `${student.firstname || ''} ${student.middlename || ''} ${student.surname || ''}`.trim(),
                )
                setValue('admission_number', student.admission_number || '')
                setValue('class', student.present_class || '')
            }
        }
    }, [studentId, studentList, setValue])

    // Load invoice data when component mounts
    useEffect(() => {
        if (studentId && invoiceList?.length > 0) {
            // const invoice = invoiceList?.filteredInvoice(studentId) || {}
            const invoice = invoiceList.find(
                (s) => Number(s.student_id) === Number(studentId),
            )
            if (invoice) {
                setValue('due_date', invoice.due_date)
                setValue('fee', invoice.fee)
            }
        }
    }, [studentId, invoiceList, setValue])

    const hasValidFees = watchedFees.some((fee) => fee.feetype && fee.amount)

    const hasInvoiceDate = watch('due_date')

    const handleUpdate = async (data: InvoiceFormData) => {
        const payload = {
            // admission_number: data.admission_number,
            // fullname: data.fullname,
            // student_id: data.student_id,
            // class: data.class,
            due_date: data.due_date,
            fee: data.fee.map((feeItem) => ({
                feetype: feeItem.feetype,
                amount: feeItem.amount,
                discount: feeItem.discount || '0',
                discount_amount: feeItem.discount_amount || feeItem.amount,
            })),
        }

        await updateInvoice(
            { id: currentInvoice?.id, ...payload },
            {
                onSuccess: () => {
                    toastUtil(
                        'Success',
                        'Invoice updated successfully!',
                        'success',
                    )
                    refetchInvoices()
                    // refetchInvoices2()
                    refetchPayments()
                    refetchStudents()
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
                        `${errorRsp === 'Invoice already created' ? errorRsp : 'Failed to create invoice'}`,
                        // 'Academic period update failed',
                        `${errorRsp === 'Invoice already created' ? 'danger' : 'danger'}`,
                        // 'danger',
                    )
                },
            },
        )
    }

    // Custom submit handler to check fees before form validation
    const handleFormSubmit = (data: InvoiceFormData) => {
        // Check if no fees have been added and show toast
        if (!hasValidFees && hasInvoiceDate) {
            toastUtil('Warning', 'Add at least one fee information', 'warning')
            return
        }
        if (newFeeInput?.feetype && hasInvoiceDate) {
            toastUtil(
                'Warning',
                `${toSentenceCase(newFeeInput.feetype)} selected but not added`,
                'warning',
            )
            return
        }

        // If fees exist, proceed with normal creation
        handleUpdate(data)
    }

    // Direct validation check for submit button
    const handleSubmitClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        // Check if no fees have been added and show toast
        if (!hasValidFees && hasInvoiceDate) {
            e.preventDefault()
            toastUtil('Warning', 'Add at least one fee information', 'warning')
            return
        }
        // If fees exist, let the form submit normally
    }

    const handleAddFee = () => {
        if (newFeeInput.feetype && newFeeInput.amount) {
            append({
                feetype: newFeeInput.feetype,
                amount: newFeeInput.amount,
                discount: newFeeInput.discount || '0',
                discount_amount: newFeeInput.discount_amount,
            })

            // Reset the input row
            setNewFeeInput({
                feetype: '',
                amount: '',
                discount: '0',
                discount_amount: '',
            })
        }
    }

    const handleRemoveFee = (index: number) => {
        remove(index)
    }

    // Check if new fee input is valid for adding
    const isNewFeeInputValid = () => {
        return newFeeInput.feetype && newFeeInput.amount
    }

    const handleBack = () => {
        navigate('/people/students/students-account')
    }

    const renderInputField = (
        name: keyof InvoiceFormData,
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
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                                'bg-gray-100': readOnly,
                            })}
                            readOnly={readOnly}
                            onChange={(e) => field.onChange(e.target.value)}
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

    // Function for displaying existing fees (read-only)
    const renderFeeDisplayField = (label: string, value: string) => (
        <div className="flex flex-col space-y-3">
            <p className="whitespace-nowrap">{label}</p>
            <InputWithSkeleton loading={allLoading}>
                <Input
                    readOnly
                    type="text"
                    value={value}
                    className="bg-gray-100"
                />
            </InputWithSkeleton>
        </div>
    )

    // Function for the new fee input row
    const renderNewFeeSelectField = (
        label: string,
        placeholder: string,
        field: 'feetype' | 'amount' | 'discount',
        type: string = 'text',
    ) => (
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
                {field === 'feetype' ? (
                    <Select
                        placeholder={placeholder}
                        value={
                            newFeeInput.feetype
                                ? availableFeeOptions.find(
                                      (option) =>
                                          option.value === newFeeInput.feetype,
                                  )
                                : null
                        }
                        options={availableFeeOptions}
                        isDisabled={feesLoading}
                        onChange={(option) => {
                            setNewFeeInput((prev) => ({
                                ...prev,
                                feetype: option?.value || '',
                                amount: option?.amount || '',
                            }))
                        }}
                    />
                ) : field === 'amount' ? (
                    <Input
                        readOnly
                        type={type}
                        placeholder={placeholder}
                        value={newFeeInput[field]}
                        className="bg-gray-100"
                    />
                ) : (
                    <Input
                        type={type}
                        placeholder={placeholder}
                        value={newFeeInput[field]}
                        onChange={(e) => {
                            setNewFeeInput((prev) => ({
                                ...prev,
                                [field]: e.target.value,
                            }))
                        }}
                    />
                )}
            </InputWithSkeleton>
        </div>
    )

    console.log({
        studentsData,
        // currentStudent,
        studentId,
        studentData,
        studentList,
        fields,
        hasValidFees,
        hasInvoiceDate,
        invoicesData,
        invoiceList,
        currentInvoice,
        newFeeInput,
    })

    return (
        <form className="" onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className="space-y-8">
                        {/* Student Information Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">
                                Student Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                                {renderInputField(
                                    'student_id',
                                    'Student ID*',
                                    'Student ID',
                                    true,
                                )}
                                {renderInputField(
                                    'fullname',
                                    'Full Name*',
                                    'Full Name',
                                    true,
                                )}
                                {renderInputField(
                                    'class',
                                    'Class*',
                                    'Class',
                                    true,
                                )}
                                {renderInputField(
                                    'admission_number',
                                    'Admission Number*',
                                    'Admission Number',
                                    true,
                                )}
                            </div>
                        </div>

                        {/* Fee Information Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">
                                Fee Information
                            </h3>

                            {/* Display existing fees */}
                            {fields.map((field, index) => (
                                <div
                                    key={field.id}
                                    className="mb-4 border rounded-[20px] py-4 px-4 bg-blue-200/10"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                                        {renderFeeDisplayField(
                                            'Fee Type',
                                            watchedFees[index]?.feetype || '',
                                        )}
                                        {renderFeeDisplayField(
                                            'Amount (₦)',
                                            watchedFees[index]?.amount || '',
                                        )}
                                        {renderFeeDisplayField(
                                            'Discount (%)',
                                            watchedFees[index]?.discount || '0',
                                        )}
                                        <div className="flex flex-col space-y-3">
                                            <p className="whitespace-nowrap">
                                                Discount Amount (₦)
                                            </p>
                                            <div className="flex items-end gap-2">
                                                <div className="flex-1">
                                                    <InputWithSkeleton
                                                        loading={allLoading}
                                                    >
                                                        <Input
                                                            readOnly
                                                            type="text"
                                                            placeholder="Calculated Amount"
                                                            value={
                                                                watchedFees[
                                                                    index
                                                                ]
                                                                    ?.discount_amount ||
                                                                ''
                                                            }
                                                            className="bg-gray-100"
                                                        />
                                                    </InputWithSkeleton>
                                                </div>
                                                <Button
                                                    type="button"
                                                    variant="default"
                                                    size="md"
                                                    className="text-red-600 hover:text-red-800 hover:border-red-800 hover:ring-red-600 mb-0 hidden lg:flex"
                                                    icon={<TbTrash />}
                                                    onClick={() =>
                                                        handleRemoveFee(index)
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            type="button"
                                            variant="default"
                                            size="md"
                                            className="text-red-600 hover:text-red-800 mb-0 md:col-span-2 lg:hidden"
                                            icon={<TbTrash />}
                                            onClick={() =>
                                                handleRemoveFee(index)
                                            }
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))}

                            {/* New fee input row */}
                            <div className="mb-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                                    {renderNewFeeSelectField(
                                        'Fee Type*',
                                        'Select Fee Type',
                                        'feetype',
                                    )}
                                    {renderNewFeeSelectField(
                                        'Amount* (₦)',
                                        'Enter Amount',
                                        'amount',
                                        'number',
                                    )}
                                    {renderNewFeeSelectField(
                                        'Discount (%)',
                                        'Enter Discount Percentage',
                                        'discount',
                                        'number',
                                    )}
                                    <div className="flex flex-col space-y-3">
                                        <p className="whitespace-nowrap">
                                            Discount Amount (₦)
                                        </p>
                                        <div className="flex items-end gap-2">
                                            <div className="flex-1">
                                                <InputWithSkeleton
                                                    loading={allLoading}
                                                >
                                                    <Input
                                                        readOnly
                                                        type="text"
                                                        placeholder="Calculated Amount"
                                                        value={
                                                            newFeeInput.discount_amount
                                                        }
                                                        className="bg-gray-100"
                                                    />
                                                </InputWithSkeleton>
                                            </div>
                                            <Button
                                                type="button"
                                                variant="solid"
                                                size="md"
                                                icon={<TbPlus />}
                                                className="mb-0 hidden lg:flex"
                                                disabled={!isNewFeeInputValid()}
                                                onClick={handleAddFee}
                                            />
                                        </div>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="solid"
                                        size="md"
                                        className=" mb-0 md:col-span-2 lg:hidden"
                                        icon={<TbPlus />}
                                        onClick={handleAddFee}
                                    >
                                        Add Fee
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Invoice Due Date Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">
                                Invoice Details
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                                {renderInputField(
                                    'due_date',
                                    'Invoice Due Date*',
                                    'Select Due Date',
                                    false,
                                    'date',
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
                            loading={updateInvoicePending}
                            disabled={updateInvoicePending}
                            onClick={handleSubmitClick}
                        >
                            Update Invoice
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default InvoiceEditPage
