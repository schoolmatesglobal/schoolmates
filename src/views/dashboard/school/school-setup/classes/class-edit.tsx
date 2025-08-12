import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { ClassSchema, classValidationSchema } from './util/schemas'
import { useClasses } from './util/useClasses'
import { useEffect } from 'react'

const ClassEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const {
        getClasses: {
            data: classes,
            isFetching: fetchingClasses,
            refetch: refetchClasses,
        },
        updateClass: {
            mutate: mutateUpdateClass,
            isPending: updateClassPending,
        },
    } = useClasses()

    const filteredClass = classes?.filteredClass(id)

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<ClassSchema>({
        defaultValues: {
            class_name: filteredClass?.class_name || '',
            campus: filteredClass?.campus || '',
        },
        resolver: zodResolver(classValidationSchema),
    })

   

    const handleUpdate = (values: ClassSchema) => {
        mutateUpdateClass(
            { id, ...values },
            {
                onSuccess: () => {
                    refetchClasses()
                    toastUtil(
                        'Class Updated',
                        'Class updated successfully',
                        'success',
                    )
                    navigate('/school/school-setup/classes')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Class Not Updated',
                        'Class update failed',
                        'danger',
                    )
                },
            },
        )
    }

    const renderInputField = (
        name: keyof ClassSchema,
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
                        loading={fetchingClasses || updateClassPending}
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
        navigate('/school/school-setup/classes')
    }

     useEffect(() => {
        if (filteredClass) {
            setValue('class_name', filteredClass.class_name)
            setValue('campus', filteredClass.campus)
        }
    }, [filteredClass, control])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'class_name',
                            'Class Name',
                            'Enter Class Name',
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
                                loading={updateClassPending}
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

export default ClassEditPage
