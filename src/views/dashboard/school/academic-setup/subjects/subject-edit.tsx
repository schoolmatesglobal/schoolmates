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
import { SubjectSchema, subjectValidationSchema } from './util/schemas'
import { useSubjects } from './util/useSubjects'
import { useEffect } from 'react'

const SubjectEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const {
        getSubjects: {
            data: subjects,
            isFetching: fetchingSubjects,
            refetch: refetchSubjects,
        },
        updateSubject: {
            mutate: mutateUpdateSubject,
            isPending: updateSubjectPending,
        },
    } = useSubjects()

    const filteredSubject = subjects?.filteredSubject(id)

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<SubjectSchema>({
        defaultValues: {
            subject: filteredSubject?.subject || '',
            // code: filteredSubject?.code || '',
            // description: filteredSubject?.description || '',
        },
        resolver: zodResolver(subjectValidationSchema),
    })

    const handleUpdate = (values: SubjectSchema) => {
        mutateUpdateSubject(
            { id, ...values },
            {
                onSuccess: () => {
                    refetchSubjects()
                    toastUtil(
                        'Subject Updated',
                        'Subject updated successfully',
                        'success',
                    )
                    navigate('/school/academic-setup/subjects')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Subject Not Updated',
                        'Subject update failed',
                        'danger',
                    )
                },
            },
        )
    }

    const renderInputField = (
        name: keyof SubjectSchema,
        label: string,
        placeholder: string,
        transform?: (val: string) => string,
        pattern?: RegExp,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p className="whitespace-nowrap">{label}</p>
                    <InputWithSkeleton loading={allFetching}>
                        <Input
                            type="text"
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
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
        navigate('/school/academic-setup/subjects')
    }

    useEffect(() => {
        setValue('subject', filteredSubject?.subject || '')
    }, [filteredSubject?.subject])

    const allFetching = fetchingSubjects || updateSubjectPending

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'subject',
                            'Subject Name',
                            'Enter Subject Name',
                        )}
                        {/* {renderInputField(
                            'code',
                            'Subject Code',
                            'Enter Subject Code',
                        )}
                        {renderInputField(
                            'description',
                            'Description',
                            'Enter Description',
                        )} */}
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
                                loading={updateSubjectPending}
                                // size='lg'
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

export default SubjectEditPage
