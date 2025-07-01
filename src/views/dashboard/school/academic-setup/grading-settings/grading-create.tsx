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
import { GradingSchema, gradingValidationSchema } from './util/schemas'
import { useResultGrading } from './util/useResultGrading'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'
import { useBroadSheet } from '@/views/dashboard/academic-works/results/broadsheet/util/useBroadSheet'
// import { useView } from '../../results-view/util/useView'
// import { useCompute } from '../../results-compute/util/useCompute'
// import { useBroadSheet } from '../../broadsheet/util/useBroadSheet'

const GradingCreatePage = () => {
    const navigate = useNavigate()

    const { getScoreGrading: gsg2 } = useView()
    const { getScoreGrading: gsg3 } = useBroadSheet()
    // const { : gss3 } = useCompute()

    const {
        getScoreGrading: { refetch: refetchGradeList },
        postGrading: {
            mutate: mutatePostGrading,
            isPending: postGradingPending,
        },
    } = useResultGrading()

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<GradingSchema>({
        defaultValues: {
            score_from: '',
            score_to: '',
            grade: '',
            remark: '',
        },
        resolver: zodResolver(gradingValidationSchema),
    })

    const handleCreate = (values: GradingSchema) => {
        mutatePostGrading(
            { ...values },
            {
                onSuccess: () => {
                    refetchGradeList()
                    gsg2.refetch()
                    gsg3.refetch()
                    toastUtil(
                        `Result Grade Created`,
                        `Result grade have been updated successfully`,
                        'success',
                    )
                    navigate('/school/academic-setup/grading-settings')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Result Grade Not Created`,
                        `Result grade creation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const renderInputField = (
        name: keyof GradingSchema,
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
                                if (
                                    (name === 'score_from' ||
                                        name === 'score_to') &&
                                    Number.isNaN(Number(value))
                                )
                                    return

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
        navigate('/school/academic-setup/grading-settings')
    }

    const allFetching = postGradingPending

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'score_from',
                            'Score From',
                            'Enter Score From',
                        )}
                        {renderInputField(
                            'score_to',
                            'Score To',
                            'Enter Score To',
                        )}
                        {renderInputField(
                            'grade',
                            'Grade',
                            'Enter Grade',
                            (val) => val.toUpperCase(),
                            /^[A-Za-z0-9+\-\s]*$/,
                        )}
                        {renderInputField(
                            'remark',
                            'Remark',
                            'Enter Remark',
                            (val) => val.toUpperCase(),
                            /^[A-Za-z+\-\s]*$/,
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
                                // className="md:min-w-[180px]"
                                loading={postGradingPending}
                                // onClick={handleUpdate}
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

export default GradingCreatePage
