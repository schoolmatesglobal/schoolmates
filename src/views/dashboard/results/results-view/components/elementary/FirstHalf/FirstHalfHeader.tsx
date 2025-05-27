import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton, Switcher } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import React, { useCallback, useEffect } from 'react'
import { IoPrintOutline } from 'react-icons/io5'
import { useView } from '../../../util/useView'
import {
    resultStatusAtom,
    resultStatusCheckAtom,
    selectedStudentAtom,
    tagValuesAtom,
} from '../../../util/store'
import { useDesignation } from '@/utils/useDesignation'
import { toastUtil } from '@/utils/toastUtil'
import { BiLock, BiLockOpen } from 'react-icons/bi'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
    handlePrint,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const [resultStatus, setResultStatus] = useAtom(resultStatusAtom)
    const [resultChecked, setResultChecked] = useAtom(resultStatusCheckAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const { isStudent } = useDesignation()
    // const [selectedStudent, setSelectedStudent] = useAtom(selectedStudentAtom)

    const {
        releaseResult,
        withholdResult,
        getDynamicMidTermResult: {
            data: mdR,
            // isFetching: isFetchingMdR,
            refetch: refetchMdR,
        },
        getDynamicFirstAssessResult: {
            data: fdR,
            // isFetching: isFetchingFdR,
            refetch: refetchFdR,
        },
        getDynamicSecondAssessResult: {
            data: sdR,
            // isFetching: isFetchingSdR,
            refetch: refetchSdR,
        },
        getDynamicThirdAssessResult: {
            data: tdR,
            // isFetching: isFetchingTdR,
            refetch: refetchTdR,
        },
        // getMidTermResult: {
        //     refetch: refetchMidTermResult,
        //     data: midtermResults,
        //     isFetching: isFetchingMidtermResults,
        // },
        // getFirstAssessmentResult: {
        //     refetch: refetchFirstAssessmentResult,
        //     data: firstAssessmentResults,
        //     isFetching: isFetchingFirstAssessmentResults,
        // },
        // getSecondAssessmentResult: {
        //     refetch: refetchSecondAssessmentResult,
        //     data: secondAssessmentResults,
        //     isFetching: isFetchingSecondAssessmentResults,
        // },
    } = useView()

    const resultData =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.results
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.results
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.results
                : mdR?.results

    const handleResultMutation = (
        action: 'release' | 'withhold',
        successMessage: string,
        errorMessage: string,
    ) => {
        const mutation =
            action === 'release' ? releaseResult.mutate : withholdResult.mutate

        mutation(undefined, {
            onSuccess: () => {
                refetchFdR()
                refetchSdR()
                refetchTdR()
                refetchMdR()
                // if (tagValues.assessment?.value === 'First Assessment') {
                // } else if (
                //     tagValues.assessment?.value === 'Second Assessment'
                // ) {
                // } else {
                // }
                setTimeout(() => {
                    toastUtil(
                        action === 'release'
                            ? 'Result Released'
                            : 'Result Withheld',
                        successMessage,
                        'success',
                    )
                }, 2000)
            },
            onError: () => {
                setTimeout(() => {
                    toastUtil('Result Not Released', errorMessage, 'danger')
                }, 2000)
            },
        })
    }

    const handleSwitchChange = useCallback(
        (checked: boolean) => {
            setResultChecked(checked)
            checked
                ? handleResultMutation(
                      'release',
                      'First half result released successfully',
                      'First half result release failed',
                  )
                : handleResultMutation(
                      'withhold',
                      'First half result withheld successfully',
                      'First half result withholding failed',
                  )
        },
        [selectedStudent],
    )

    useEffect(() => {
        setResultChecked(resultStatus === 'released')
        setResultStatus(resultData?.status)
    }, [resultStatus, selectedStudent, resultData?.status])

    console.log({
        tagValues,
        resultChecked,
        resultStatus,
        resultData,
        selectedStudent,
    })

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<IoPrintOutline />}
                        onClick={() => handlePrint()}
                    >
                        Print
                    </Button>
                    {!isStudent && (
                        <>
                            {' '}
                            {subjectsLoading ? (
                                <Skeleton
                                    width={50}
                                    height={28}
                                    className="rounded-full"
                                />
                            ) : (
                                <Switcher
                                    unCheckedContent={
                                        <BiLockOpen className="text-lg" />
                                    }
                                    checkedContent={
                                        <BiLock className="text-lg" />
                                    }
                                    disabled={
                                        !resultStatus ||
                                        releaseResult.isPending ||
                                        withholdResult.isPending
                                    }
                                    checked={resultChecked}
                                    switcherClass={`${
                                        resultStatus === 'released'
                                            ? 'bg-green-500'
                                            : resultStatus === 'not-released'
                                              ? 'bg-yellow-500'
                                              : 'bg-gray-500'
                                    }`}
                                    onChange={handleSwitchChange}
                                />
                            )}
                        </>
                    )}
                </div>
                {!isStudent && (
                    <div>
                        {subjectsLoading ? (
                            <Skeleton width={120} height={20} />
                        ) : (
                            <TagComp
                                value={
                                    resultStatus === 'released'
                                        ? 'Result Released'
                                        : resultStatus === 'not-released'
                                          ? 'Not Released'
                                          : 'Result Withheld'
                                }
                                state={
                                    resultStatus === 'released'
                                        ? 'Success'
                                        : resultStatus === 'not-released'
                                          ? 'Warning'
                                          : 'Error'
                                }
                            />
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FirstHalfHeader
