import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { AdaptiveCard, Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { PreschoolSchema, preschoolValidationSchema } from './util/schemas'
import { usePreschools } from './util/usePreschools'
import { useEffect } from 'react'

const PreschoolEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        getPreschools: {
            data: preschools,
            isFetching: fetchingPreschools,
            refetch: refetchPreschools,
        },
        updatePreschool: {
            mutate: mutateUpdatePreschool,
            isPending: updatePreschoolPending,
        },
    } = usePreschools()

    const filteredPreschool = preschools?.filteredPreschool(id)

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<PreschoolSchema>({
        defaultValues: {
            name: filteredPreschool?.name || '',
            campus: filteredPreschool?.campus || '',
        },
        resolver: zodResolver(preschoolValidationSchema),
    })

    const handleUpdate = (values: PreschoolSchema) => {
        mutateUpdatePreschool(
            { id, ...values },
            {
                onSuccess: () => {
                    refetchPreschools()
                    toastUtil(
                        'Preschool Updated',
                        'Preschool updated successfully',
                        'success',
                    )
                    navigate('/school/school-setup/preschools')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Preschool Not Updated',
                        'Preschool update failed',
                        'danger',
                    )
                },
            },
        )
    }

    const renderInputField = (
        name: keyof PreschoolSchema,
        label: string,
        placeholder: string,
        transform?: (val: string) => string,
        pattern?: RegExp,
        readOnly?: boolean,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p className="whitespace-nowrap">{label}</p>
                    <InputWithSkeleton
                        loading={fetchingPreschools || updatePreschoolPending}
                    >
                        <Input
                            type="text"
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            readOnly={readOnly}
                            onChange={(e) => {
                                let value = e.target.value
                                if (transform) value = transform(value)
                                if (pattern && !pattern.test(value)) return
                                field.onChange(value)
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
        navigate('/school/school-setup/preschools')
    }

    useEffect(() => {
        if (filteredPreschool) {
            setValue('name', filteredPreschool.name)
            setValue('campus', filteredPreschool.campus)
        }
    }, [filteredPreschool, setValue])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <Container className="min-h-[calc(80vh-80px)]">
                <AdaptiveCard>
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'name',
                            'Preschool Name',
                            'Enter Preschool Name',
                        )}
                        {renderInputField(
                            'campus',
                            'Campus',
                            'Enter Campus',
                            undefined,
                            undefined,
                            true,
                        )}
                    </div>
                </AdaptiveCard>
            </Container>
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
                                loading={updatePreschoolPending}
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

export default PreschoolEditPage
