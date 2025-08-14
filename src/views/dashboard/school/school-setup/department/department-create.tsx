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
import { DepartmentSchema, departmentValidationSchema } from './util/schemas'
import { useDepartments } from './util/useDepartments'

const DepartmentCreatePage = () => {
    const navigate = useNavigate()
    const {
        getDepartments: { refetch: refetchDepartments },
        postDepartment: {
            mutate: mutatePostDepartment,
            isPending: postDepartmentPending,
        },
    } = useDepartments()

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<DepartmentSchema>({
        defaultValues: {
            department_id: '',
            department_name: '',
        },
        resolver: zodResolver(departmentValidationSchema),
    })

    const handleCreate = (values: DepartmentSchema) => {
        mutatePostDepartment(values, {
            onSuccess: () => {
                // Refetch department data to ensure fresh data when navigating back
                refetchDepartments()
                toastUtil(
                    'Department Created',
                    'Department created successfully',
                    'success',
                )
                navigate('/school/school-setup/department')
            },
            //eslint-disable-next-line
            onError: (err: any) => {
                console.log({ err })
                const errorMessage =
                    err?.response?.data?.message ||
                    err?.message ||
                    'Department creation failed'
                toastUtil('Department Not Created', errorMessage, 'danger')
            },
        })
    }

    const renderInputField = (
        name: keyof DepartmentSchema,
        label: string,
        placeholder: string,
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
                    <InputWithSkeleton loading={postDepartmentPending}>
                        <Input
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                field.onChange(e.target.value)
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
        navigate('/school/school-setup/department')
    }

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className="space-y-8">
                        <div>
                            {/* <h3 className="text-lg font-bold mb-4">
                                Department Information
                            </h3> */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {renderInputField(
                                    'department_id',
                                    'Department ID*',
                                    'Enter Department ID',
                                )}
                                {renderInputField(
                                    'department_name',
                                    'Department Name*',
                                    'Enter Department Name',
                                )}
                            </div>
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
                                loading={postDepartmentPending}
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

export default DepartmentCreatePage
