import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input } from '@/components/ui'
import React, { useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useExtraCurricular } from './util/useExtraCurricular'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { useCompute } from '@/views/dashboard/academic-works/results/compute/util/useCompute'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'
// import { useCompute } from '../results-compute/util/useCompute'
// import { useView } from '../results-view/util/useView'

type ECValues = {
    name?: string
}

const ExtraCurricularCreate = () => {
    const navigate = useNavigate()

    const {
        getExtraCurricular: { refetch: refetchExtraCurricular },
        postExtraCurricular: { mutate: mutatePostEC, isPending: postECPending },
    } = useExtraCurricular()
    const { getActivities: ga2 } = useCompute()
    const { getActivities: ga3 } = useView()

    const [gradeValues, setGradeValues] = useState<ECValues>({
        name: '',
    })

    const [showError, setShowError] = useState(false)

    const handleUpdate = () => {
        if (!gradeValues.name) {
            setShowError(true)
            toastUtil(
                'Missing Field',
                `Please ensure all fields are filled`,
                'warning',
            )
            return
        }
        mutatePostEC(
            { ...gradeValues },
            {
                onSuccess: () => {
                    refetchExtraCurricular()
                    ga2.refetch()
                    ga3.refetch()
                    toastUtil(
                        `Activity Created`,
                        `Activity have been updated successfully`,
                        'success',
                    )
                    navigate('/school/academic-setup/extra-curricular')
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Activity Not Created`,
                        `Activity creation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    const handleBack = () => {
        navigate('/school/academic-setup/extra-curricular')
    }

    const allFetching = postECPending

    return (
        <div>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className=" grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="flex flex-col space-y-3">
                            <p className="whitespace-nowrap">Activity</p>
                            <InputWithSkeleton
                                loading={allFetching}
                                // noData={false}
                            >
                                <Input
                                    type="text"
                                    placeholder="Enter Activity"
                                    value={gradeValues.name}
                                    className={classNames({
                                        'ring ring-red-500 focus:ring focus:ring-red-500':
                                            !gradeValues.name && showError,
                                    })}
                                    onChange={(e) => {
                                        const value =
                                            e.target.value.toUpperCase() // Convert input to uppercase
                                        // Allow only letters (A-Z, a-z), spaces, and symbols (+, -)
                                        if (!/^[A-Za-z+\-\s]*$/.test(value))
                                            return
                                        setGradeValues({
                                            ...gradeValues,
                                            name: value,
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
                                className="w-fit md:min-w-[200px]"
                                loading={postECPending}
                                onClick={handleUpdate}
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

export default ExtraCurricularCreate
