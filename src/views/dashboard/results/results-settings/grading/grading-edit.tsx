import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import React, { useEffect, useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate, useParams } from 'react-router-dom'
import { useResultGrading } from './util/useResultGrading'

const GradingEditPage = () => {
    const { id } = useParams()

    type GradeValues = {
        score_from?: string
        score_to?: string
        grade?: string
        remark?: string
    }

    const navigate = useNavigate()

    const {
        getScoreGrading: {
            data: grade,
            isFetching: fetchingGradeList,
            refetch: refetchGradeList,
        },
        updateGrading: {
            mutate: mutateUpdateGrading,
            isPending: updateGradingPending,
        },
    } = useResultGrading()

    const [gradeValues, setGradeValues] = useState<GradeValues>({
        score_from: '',
        score_to: '',
        grade: '',
        remark: '',
    })

    const filteredGrade = grade?.filteredGrade(id)

    const [showError, setShowError] = useState(false)

    const handleUpdate = () => {
        // setDeleteConfirmationOpen(true)
        if (
            !gradeValues.score_from ||
            !gradeValues.score_to ||
            !gradeValues.grade ||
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
        mutateUpdateGrading(
            { id, ...gradeValues },
            {
                onSuccess: () => {
                    // refetchEndOfTermResult()
                    // setOpenModal(false)
                    refetchGradeList()
                    toastUtil(
                        `Result Grades Updated`,
                        `Result grades have been updated successfully`,
                        'success',
                    )
                    navigate('/results/settings/grading')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Result Grades Not Updated`,
                        `Result grades update failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/results/settings/grading')
    }

    const allFetching = fetchingGradeList || updateGradingPending

    useEffect(() => {
        setGradeValues({
            score_from: filteredGrade?.score_from,
            score_to: filteredGrade?.score_to,
            grade: filteredGrade?.grade,
            remark: filteredGrade?.remark,
        })
    }, [grade?.gradeList])

    console.log({ filteredGrade })

    return (
        <div className="">
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Score From</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                noData={!filteredGrade?.score_from}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Score From"
                                    value={gradeValues.score_from}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.score_from &&
                                            showError,
                                    })}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        if (Number.isNaN(Number(value))) return
                                        setGradeValues({
                                            ...gradeValues,
                                            score_from: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Score To</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                noData={!filteredGrade?.score_to}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Score To"
                                    value={gradeValues.score_to}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.score_to && showError,
                                    })}
                                    onChange={(e) => {
                                        const value = e.target.value
                                        if (Number.isNaN(Number(value))) return
                                        setGradeValues({
                                            ...gradeValues,
                                            score_to: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Grade</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                noData={!filteredGrade?.grade}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Grade"
                                    value={gradeValues.grade}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.grade && showError,
                                    })}
                                    onChange={(e) => {
                                        const value =
                                            e.target.value.toUpperCase() // Convert input to uppercase
                                        // Allow only letters (A-Z, a-z) and symbols (+, -)
                                        if (!/^[A-Za-z+-]*$/.test(value)) return
                                        setGradeValues({
                                            ...gradeValues,
                                            grade: value,
                                        })
                                    }}
                                />
                            </InputWithSkeleton>
                        </div>
                        <div className="flex flex-col space-y-3 ">
                            <p className="whitespace-nowrap">Remark</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                noData={!filteredGrade?.remark}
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
                                loading={updateGradingPending}
                                onClick={handleUpdate}
                            >
                                Update
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </div>
    )
}

export default GradingEditPage

const InputWithSkeleton = ({
    children,
    loading,
    noData,
}: {
    children: React.ReactNode
    loading: boolean
    noData: boolean
}) => {
    return (
        <div className="">
            {!loading && children}
            {loading && (
                <Skeleton
                    width={'100%'}
                    height={50}
                    className="rounded-[10px]"
                    animation={!noData}
                />
            )}
        </div>
    )
}
