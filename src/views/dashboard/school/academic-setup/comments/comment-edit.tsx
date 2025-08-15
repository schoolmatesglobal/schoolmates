import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { CommentSchema, commentValidationSchema } from './util/schemas'
import { useComments } from './util/useComments'

const CommentEditPage = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = useDesignation()

    const {
        getComments: {
            data: comments,
            isFetching: fetchingComments,
            refetch: refetchComments,
        },
        updateComment: {
            mutate: mutateUpdateComment,
            isPending: updateCommentPending,
        },
    } = useComments()

    const filteredComment = comments?.filteredComment(id)

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<CommentSchema>({
        defaultValues: {
            hos_comment: filteredComment?.hos_comment || '',
        },
        resolver: zodResolver(commentValidationSchema),
    })

    const handleUpdate = (values: CommentSchema) => {
        const payload = {
            id: id!,
            ...values,
            hos_id: Number(user?.id) || "",
        }

        mutateUpdateComment(payload, {
            onSuccess: () => {
                refetchComments()
                toastUtil(
                    'Comment Updated',
                    'Comment updated successfully',
                    'success',
                )
                navigate('/school/academic-setup/comments')
            },
            onError: (err) => {
                console.log({ err })
                toastUtil(
                    'Comment Not Updated',
                    'Comment update failed',
                    'danger',
                )
            },
        })
    }

    const renderInputField = (
        name: keyof CommentSchema,
        label: string,
        placeholder: string,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p className="whitespace-nowrap">{label}</p>
                    <InputWithSkeleton loading={allFetching}>
                        <textarea
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames(
                                'input input-md h-11 focus:ring-primary-600 focus-within:ring-primary-600 focus-within:border-primary-600 focus:border-primary-600',
                                {
                                    'ring ring-red-500 focus:ring focus:ring-red-500':
                                        errors[name],
                                },
                            )}
                            style={{ minHeight: '150px', maxHeight: '300px' }}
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
        navigate('/school/academic-setup/comments')
    }

    useEffect(() => {
        setValue('hos_comment', filteredComment?.hos_comment || '')
    }, [filteredComment?.hos_comment, setValue])

    const allFetching = fetchingComments || updateCommentPending

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className="grid grid-cols-1 gap-5">
                        {renderInputField(
                            'hos_comment',
                            'Comment',
                            'Enter Comment',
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
                                loading={updateCommentPending}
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

export default CommentEditPage
