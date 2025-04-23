import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useResultGradePoint } from './util/useResultGradePoint'

const GradingCreatePage = () => {
    // const { id } = useParams()

    type GradeValues = {
        min_mark: string
        max_mark: string
        grade_point?: string
        key_range?: string
        remark: string
    }

    const navigate = useNavigate()

    const {
        getGradePoint: { refetch: refetchGradePoint },
        postGradePoint: {
            mutate: mutatePostGradePoint,
            isPending: postGradePointPending,
        },
    } = useResultGradePoint()

    const [gradeValues, setGradeValues] = useState<GradeValues>({
        min_mark: '',
        max_mark: '',
        grade_point: '',
        key_range: '',
        remark: '',
    })

    // const filteredGrade = grade?.filteredGrade(id)

    const [showError, setShowError] = useState(false)

    const handleCreate = () => {
        // setDeleteConfirmationOpen(true)
        if (
            !gradeValues.min_mark ||
            !gradeValues.max_mark ||
            !gradeValues.remark
        ) {
            setShowError(true)
            toastUtil(
                'Missing Field',
                `Please ensure all fields are filled`,
                'warning',
            )

            return
        }
        if (
            Number(gradeValues.min_mark) < 0 ||
            Number(gradeValues.min_mark) > 5 ||
            Number(gradeValues.max_mark) < 0 ||
            Number(gradeValues.max_mark) > 5
        ) {
            setShowError(true)
            toastUtil(
                'Incorrect Input',
                `Both points should be between 0 to 5`,
                'warning',
            )

            return
        }
        mutatePostGradePoint(
            {
                min_mark: Number(gradeValues.min_mark),
                max_mark: Number(gradeValues.max_mark),
                grade_point: Number(gradeValues.max_mark),
                remark: gradeValues.remark,
                key_range: `${gradeValues.min_mark} - ${gradeValues.max_mark}`,
            },
            {
                onSuccess: () => {
                    refetchGradePoint()
                    toastUtil(
                        `Grade Point Created`,
                        `Grade point have been created successfully`,
                        'success',
                    )
                    navigate('/results/settings/grade-point')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Grade Point Not Created`,
                        `Grade point creation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/results/settings/grade-point')
    }

    const allFetching = postGradePointPending

    // console.log({ filteredGrade })

    return (
        <div className="">
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Min Point</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                // noData={false}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Min Point"
                                    value={gradeValues.min_mark}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.min_mark && showError,
                                    })}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        setShowError(false)
                                        if (Number.isNaN(Number(value))) return
                                        setGradeValues({
                                            ...gradeValues,
                                            min_mark: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Max Point</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                // noData={!filteredGrade?.max_mark}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Max Point"
                                    value={gradeValues.max_mark}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.max_mark && showError,
                                    })}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        setShowError(false)
                                        if (Number.isNaN(Number(value))) return
                                        setGradeValues({
                                            ...gradeValues,
                                            max_mark: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>

                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Remark</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                // noData={!filteredGrade?.remark}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Remark"
                                    value={gradeValues.remark}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.remark && showError,
                                    })}
                                    onChange={(e) => {
                                        const value =
                                            e.target.value.toUpperCase() // Convert input to uppercase
                                        // Allow only letters (A-Z, a-z) and symbols (+, -)
                                        setShowError(false)
                                        if (!/^[A-Za-z+-]*$/.test(value)) return
                                        setGradeValues({
                                            ...gradeValues,
                                            remark: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>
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
                                // className="md:min-w-[180px]"
                                loading={postGradePointPending}
                                onClick={handleCreate}
                            >
                                Create
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </div>
    )
}

export default GradingCreatePage

// const InputWithSkeleton = ({
//     children,
//     loading,
//     noData = false,
// }: {
//     children: React.ReactNode
//     loading: boolean
//     noData?: boolean
// }) => {
//     return (
//         <div className="">
//             {!loading && children}
//             {loading && (
//                 <Skeleton
//                     width={'100%'}
//                     height={50}
//                     className="rounded-[10px]"
//                     animation={!noData}
//                 />
//             )}
//         </div>
//     )
// }
