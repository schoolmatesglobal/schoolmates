import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { GradePointSchema, gradePointValidationSchema } from './util/schemas'
import { useResultGradePoint } from './util/useResultGradePoint'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'
// import { useView } from '../../results-view/util/useView'

const GradingCreatePage = () => {
    const navigate = useNavigate()

    const {
        getGradePoint: { refetch: refetchGradePoint },
        postGradePoint: { mutate: mutatePostGradePoint, isPending },
    } = useResultGradePoint()

    const { getGradePoint: ggp2 } = useView()

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<GradePointSchema>({
        defaultValues: {
            min_mark: '',
            max_mark: '',
            remark: '',
        },
        resolver: zodResolver(gradePointValidationSchema),
    })

    const handleCreate = (values: GradePointSchema) => {
        const { min_mark, max_mark, remark } = values

        const payload = {
            min_mark: Number(min_mark),
            max_mark: Number(max_mark),
            grade_point: Number(max_mark),
            key_range: `${min_mark} - ${max_mark}`,
            remark,
        }

        mutatePostGradePoint(payload, {
            onSuccess: () => {
                refetchGradePoint()
                ggp2.refetch()
                toastUtil(
                    'Grade Point Created',
                    'Grade point created successfully',
                    'success',
                )
                navigate('/school/academic-setup/grade-point')
            },
            onError: (err) => {
                console.error(err)
                toastUtil('Error', 'Grade point creation failed', 'danger')
            },
        })
    }

    const handleBack = () => navigate('/school/academic-setup/grade-point')

    const renderInputField = (
        name: keyof GradePointSchema,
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
                    <InputWithSkeleton loading={isPending}>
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
                                    (name === 'min_mark' ||
                                        name === 'max_mark') &&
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

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'min_mark',
                            'Min Point',
                            'Enter Min Point',
                        )}
                        {renderInputField(
                            'max_mark',
                            'Max Point',
                            'Enter Max Point',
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
                        <Button
                            variant="solid"
                            type="submit"
                            className="w-fit md:min-w-[200px]"
                            loading={isPending}
                        >
                            Create
                        </Button>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
    )
}

export default GradingCreatePage
