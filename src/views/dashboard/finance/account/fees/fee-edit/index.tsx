import { OptionType } from '@/@types/common'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { FeeSchema, feeValidationSchema } from '../util/schemas'
import { useFees } from '../util/useFees'

const termOptions: OptionType[] = [
    { value: 'First Term', label: 'First Term' },
    { value: 'Second Term', label: 'Second Term' },
    { value: 'Third Term', label: 'Third Term' },
]

const FeeEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        getFees: { refetch: refetchFees, data: feesData },
        updateFee: { mutate: mutateUpdateFee, isPending: updateFeePending },
    } = useFees()

    const filteredFee = feesData?.filteredFee(id)

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<FeeSchema>({
        defaultValues: {
            feetype: '',
            amount: '',
            term: '',
            fee_status: '',
            category: '',
        },
        resolver: zodResolver(feeValidationSchema),
    })

    const renderInputField = (
        name: keyof FeeSchema,
        label: string,
        placeholder: string,
        type: string = 'text',
        options?: OptionType[],
    ) => {
        const fieldError = errors[name]
        return (
            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <div className="flex flex-col space-y-3">
                        <p className="whitespace-nowrap">{label}</p>
                        <InputWithSkeleton loading={updateFeePending}>
                            {type === 'select' ? (
                                <Select
                                    placeholder={placeholder}
                                    value={options?.find(
                                        (option) =>
                                            option.value === field.value,
                                    )}
                                    className={classNames({
                                        'ring ring-red-500 rounded-[10px] focus:ring focus:ring-red-500':
                                            fieldError,
                                    })}
                                    options={options || []}
                                    onChange={(option) => {
                                        field.onChange(option?.value || '')
                                    }}
                                />
                            ) : (
                                <Input
                                    type={type}
                                    placeholder={placeholder}
                                    value={field.value}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            fieldError,
                                    })}
                                    onChange={(e) => {
                                        if (
                                            name === 'amount' &&
                                            type === 'number'
                                        ) {
                                            // Prevent negative values for amount
                                            const value = e.target.value
                                            const numValue = parseFloat(value)
                                            if (
                                                value === '' ||
                                                (numValue >= 0 &&
                                                    !isNaN(numValue))
                                            ) {
                                                field.onChange(value)
                                            }
                                        } else {
                                            field.onChange(e.target.value)
                                        }
                                    }}
                                    min={name === 'amount' ? '0' : undefined}
                                />
                            )}
                            {fieldError?.message && (
                                <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                    {fieldError.message}
                                </p>
                            )}
                        </InputWithSkeleton>
                    </div>
                )}
            />
        )
    }

    const handleBack = () => {
        navigate('/finance/account/fees')
    }

    const handleUpdate = (values: FeeSchema) => {
        if (!id) return

        mutateUpdateFee(
            { id, ...values },
            {
                onSuccess: () => {
                    refetchFees()
                    toastUtil(
                        'Fee Updated',
                        'Fee updated successfully',
                        'success',
                    )
                    navigate('/finance/account/fees')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil('Fee Not Updated', 'Fee update failed', 'danger')
                },
            },
        )
    }

    useEffect(() => {
        if (filteredFee) {
            setValue('feetype', filteredFee.feetype)
            setValue('amount', filteredFee.amount)
            setValue('term', filteredFee.term)
            setValue('fee_status', filteredFee.fee_status)
            setValue('category', filteredFee.category)
        }
    }, [filteredFee, setValue])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'feetype',
                            'Fee Type',
                            'Enter fee type',
                        )}
                        {renderInputField(
                            'amount',
                            'Amount',
                            'Enter amount',
                            'number',
                        )}
                        {renderInputField(
                            'term',
                            'Term',
                            'Select term',
                            'select',
                            termOptions,
                        )}
                        {renderInputField(
                            'fee_status',
                            'Fee Status',
                            'Enter fee status',
                        )}
                        {renderInputField(
                            'category',
                            'Category',
                            'Enter category',
                        )}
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
                            loading={updateFeePending}
                        >
                            Update
                        </Button>
                    </div>
                </div>
            </BottomStickyBar>
        </form>
    )
}

export default FeeEditPage
