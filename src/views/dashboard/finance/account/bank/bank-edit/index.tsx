import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { BankSchema, bankValidationSchema } from '../util/schemas'
import { useBanks } from '../util/useBanks'

const BankEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        getBanks: { refetch: refetchBanks, data: banksData },
        updateBank: { mutate: mutateUpdateBank, isPending: updateBankPending },
    } = useBanks()

    const filteredBank = banksData?.filteredBank(id)

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<BankSchema>({
        defaultValues: {
            bank_name: '',
            account_name: '',
            opening_balance: '',
            account_number: '',
            account_purpose: '',
        },
        resolver: zodResolver(bankValidationSchema),
    })

    const handleUpdate = (values: BankSchema) => {
        if (!id) return

        mutateUpdateBank(
            { id, ...values },
            {
                onSuccess: () => {
                    refetchBanks()
                    toastUtil(
                        'Bank Updated',
                        'Bank updated successfully',
                        'success',
                    )
                    navigate('/finance/account/bank')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Bank Not Updated',
                        'Bank update failed',
                        'danger',
                    )
                },
            },
        )
    }

    const renderInputField = (
        name: keyof BankSchema,
        label: string,
        placeholder: string,
        type: string = 'text',
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p className="whitespace-nowrap">{label}</p>
                    <InputWithSkeleton loading={updateBankPending}>
                        <Input
                            type={type}
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                if (name === 'account_number') {
                                    // Only allow digits and limit to 10 characters
                                    const value = e.target.value
                                        .replace(/\D/g, '')
                                        .slice(0, 10)
                                    field.onChange(value)
                                } else {
                                    field.onChange(e.target.value)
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

    const handleBack = () => {
        navigate('/finance/account/bank')
    }

    useEffect(() => {
        if (filteredBank) {
            setValue('bank_name', filteredBank.bank_name)
            setValue('account_name', filteredBank.account_name)
            setValue('opening_balance', filteredBank.opening_balance)
            setValue('account_number', filteredBank.account_number)
            setValue('account_purpose', filteredBank.account_purpose)
        }
    }, [filteredBank, setValue])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'bank_name',
                            'Bank Name',
                            'Enter Bank Name',
                        )}
                        {renderInputField(
                            'account_name',
                            'Account Name',
                            'Enter Account Name',
                        )}
                        {renderInputField(
                            'account_number',
                            'Account Number',
                            'Enter Account Number',
                        )}
                        {renderInputField(
                            'opening_balance',
                            'Opening Balance',
                            'Enter Opening Balance',
                            'number',
                        )}
                        <div className="md:col-span-2">
                            {renderInputField(
                                'account_purpose',
                                'Account Purpose',
                                'Enter Account Purpose',
                            )}
                        </div>
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
                <Container>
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
                                loading={updateBankPending}
                            >
                                Update
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
    )
}

export default BankEditPage
