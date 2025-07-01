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
// import { useView } from '../../results-view/util/useView'
import { GradePointSchema, gradePointValidationSchema } from './util/schemas'
import { useResultGradePoint } from './util/useResultGradePoint'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'

const GradingEditPage = () => {
    const { id } = useParams()

    type GradeValues = {
        min_mark?: string
        max_mark?: string
        grade_point?: string
        key_range?: string
        remark?: string
    }

    const navigate = useNavigate()

    const {
        getGradePoint: {
            data: grade,
            isFetching: fetchingGradeList,
            refetch: refetchGradeList,
        },
        updateGradePoint: {
            mutate: mutateUpdateGrading,
            isPending: updateGradingPending,
        },
    } = useResultGradePoint()

    const { getGradePoint: ggp2 } = useView()

    const filteredGrade = grade?.filteredGrade(id)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<GradePointSchema>({
        defaultValues: {
            min_mark: filteredGrade?.min_mark || '',
            max_mark: filteredGrade?.max_mark || '',
            remark: filteredGrade?.remark || '',
        },
        resolver: zodResolver(gradePointValidationSchema),
    })

    const handleUpdate = (values: GradePointSchema) => {
        const { min_mark, max_mark, remark } = values

        mutateUpdateGrading(
            {
                id,
                body: {
                    min_mark: Number(min_mark),
                    max_mark: Number(max_mark),
                    grade_point: Number(max_mark),
                    remark: remark,
                    key_range: `${min_mark} - ${max_mark}`,
                },
            },
            {
                onSuccess: () => {
                    // refetchEndOfTermResult()
                    // setOpenModal(false)
                    refetchGradeList()
                    ggp2.refetch()
                    toastUtil(
                        `Grade Point Updated`,
                        `Grade Point have been updated successfully`,
                        'success',
                    )
                    navigate('/school/academic-setup/grade-point')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Grade Point Not Updated`,
                        `Grade Point update failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/school/academic-setup/grade-point')
    }

    const allFetching = fetchingGradeList || updateGradingPending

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

    // console.log({ filteredGrade })

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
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
                            loading={updateGradingPending}
                        >
                            Create
                        </Button>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
        // <div className="">
        //     <div className="min-h-[calc(80vh-80px)]">
        //         <Card className="pt-5 pb-10 px-5">
        //             <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
        //                 <div className="flex flex-col space-y-3 ">
        //                     <p className="whitespace-nowrap">Score From</p>
        //                     <InputWithSkeleton
        //                         loading={allFetching}
        //                         noData={!filteredGrade?.min_mark}
        //                     >
        //                         <Input
        //                             type="text"
        //                             placeholder="Enter Min Point"
        //                             value={gradeValues.min_mark}
        //                             className={classNames({
        //                                 'ring ring-red-500 focus:ring focus:ring-red-500':
        //                                     !gradeValues.min_mark && showError,
        //                             })}
        //                             onChange={(e) => {
        //                                 const value = e.target.value
        //                                 if (Number.isNaN(Number(value))) return
        //                                 setGradeValues({
        //                                     ...gradeValues,
        //                                     min_mark: value,
        //                                 })
        //                             }}
        //                         />
        //                     </InputWithSkeleton>
        //                 </div>
        //                 <div className="flex flex-col space-y-3 ">
        //                     <p className="whitespace-nowrap">Max Point</p>
        //                     <InputWithSkeleton
        //                         loading={allFetching}
        //                         noData={!filteredGrade?.max_mark}
        //                     >
        //                         <Input
        //                             type="text"
        //                             placeholder="Enter Max Point"
        //                             value={gradeValues.max_mark}
        //                             className={classNames({
        //                                 'ring ring-red-500 focus:ring focus:ring-red-500':
        //                                     !gradeValues.max_mark && showError,
        //                             })}
        //                             onChange={(e) => {
        //                                 const value = e.target.value
        //                                 if (Number.isNaN(Number(value))) return
        //                                 setGradeValues({
        //                                     ...gradeValues,
        //                                     max_mark: value,
        //                                 })
        //                             }}
        //                         />
        //                     </InputWithSkeleton>
        //                 </div>

        //                 <div className="flex flex-col space-y-3 ">
        //                     <p className="whitespace-nowrap">Remark</p>
        //                     <InputWithSkeleton
        //                         loading={allFetching}
        //                         noData={!filteredGrade?.remark}
        //                     >
        //                         <Input
        //                             type="text"
        //                             placeholder="Enter Remark"
        //                             value={gradeValues.remark}
        //                             className={classNames({
        //                                 'ring ring-red-500 focus:ring focus:ring-red-500':
        //                                     !gradeValues.remark && showError,
        //                             })}
        //                             onChange={(e) => {
        //                                 const value =
        //                                     e.target.value.toUpperCase() // Convert input to uppercase
        //                                 // Allow only letters (A-Z, a-z) and symbols (+, -)
        //                                 if (!/^[A-Za-z+-]*$/.test(value)) return
        //                                 setGradeValues({
        //                                     ...gradeValues,
        //                                     remark: value,
        //                                 })
        //                             }}
        //                         />
        //                     </InputWithSkeleton>
        //                 </div>
        //             </div>
        //         </Card>
        //     </div>
        //     <BottomStickyBar>
        //         <Container>
        //             <div className="flex items-center justify-between px-8">
        //                 <Button
        //                     className="ltr:mr-3 rtl:ml-3"
        //                     type="button"
        //                     variant="plain"
        //                     icon={<TbArrowNarrowLeft />}
        //                     onClick={handleBack}
        //                 >
        //                     Back
        //                 </Button>
        //                 <div className="flex items-center">
        //                     <Button
        //                         variant="solid"
        //                         type="submit"
        //                         // className="md:min-w-[180px]"
        //                         loading={updateGradingPending}
        //                         onClick={handleUpdate}
        //                     >
        //                         Update
        //                     </Button>
        //                 </div>
        //             </div>
        //         </Container>
        //     </BottomStickyBar>
        // </div>
    )
}

export default GradingEditPage
