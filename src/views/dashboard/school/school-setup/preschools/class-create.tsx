import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { PreschoolSchema, preschoolValidationSchema } from './util/schemas'
import { usePreschools } from './util/usePreschools'

const PreschoolCreatePage = () => {
    const navigate = useNavigate()
    const {
        getPreschools: { refetch: refetchPreschoolList },
        postPreschool: {
            mutate: mutatePostPreschool,
            isPending: postPreschoolPending,
        },
        user,
    } = usePreschools()

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<PreschoolSchema>({
        defaultValues: {
            name: '',
            campus: user?.campus || '',
        },
        resolver: zodResolver(preschoolValidationSchema),
    })

    const handleCreate = (values: PreschoolSchema) => {
        mutatePostPreschool(
            { ...values },
            {
                onSuccess: () => {
                    refetchPreschoolList()
                    toastUtil(
                        'Preschool Created',
                        'Preschool created successfully',
                        'success',
                    )
                    navigate('/school/school-setup/preschools')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Preschool Not Created',
                        'Preschool creation failed',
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
                    <InputWithSkeleton loading={postPreschoolPending}>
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

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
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
                </Card>
            </div>
            <BottomStickyBar>
                <Container>
                    <div className="flex items-center justify-between px-8">
                        <Button
                            className="ltr:mr-3 rtl:ml-3"
                            type="button"
                            variant="plain"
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
                                loading={postPreschoolPending}
                            >
                                Create
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
    )
}

export default PreschoolCreatePage
