import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton, Switcher } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import React, { useCallback, useEffect } from 'react'
import { HiDownload } from 'react-icons/hi'
import { useView } from '../../../util/useView'
import {
    resultStatusAtom,
    resultStatusCheckAtom,
    scoreSettingsAtom,
    selectedStudentAtom,
    tagValuesAtom,
} from '../../../util/store'
import { useDesignation } from '@/utils/useDesignation'
import { toastUtil } from '@/utils/toastUtil'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { VscFilePdf } from 'react-icons/vsc'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
    handlePrintPDF: () => void
    loading?: boolean
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
    handlePrint,
    handlePrintPDF,
    loading = false,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const [resultStatus, setResultStatus] = useAtom(resultStatusAtom)
    const [resultChecked, setResultChecked] = useAtom(resultStatusCheckAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const { isStudent } = useDesignation()

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const isOneAssess = scoreSettings?.is_default === 1
    const isTwoAssess = scoreSettings?.assessment_type === 2
    const isThreeAssess = scoreSettings?.assessment_type === 3
    const isFourAssess = scoreSettings?.assessment_type === 4
    // const [selectedStudent, setSelectedStudent] = useAtom(selectedStudentAtom)

    const {
        releaseResult,
        withholdResult,
        getDynamicMidTermResult2: { data: mdR, refetch: refetchMdR },
        getDynamicFirstAssessResult2: {
            data: fdR,
            // isFetching: isFetchingFdR,
            refetch: refetchFdR,
        },
        getDynamicSecondAssessResult2: {
            data: sdR,
            // isFetching: isFetchingSdR,
            refetch: refetchSdR,
        },
        getDynamicThirdAssessResult2: {
            data: tdR,
            // isFetching: isFetchingTdR,
            refetch: refetchTdR,
        },
        getDynamicFourthAssessResult2: {
            data: ftdR,
            // isFetching: isFetchingFtdR,
            refetch: refetchFtdR,
        },
    } = useView()

    const resultData =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.results
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.results
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.results
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? ftdR?.results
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
                if (isOneAssess) {
                    refetchMdR()
                } else if (isTwoAssess) {
                    refetchFdR()
                    refetchSdR()
                } else if (isThreeAssess) {
                    refetchFdR()
                    refetchSdR()
                    refetchTdR()
                } else if (isFourAssess) {
                    refetchFdR()
                    refetchSdR()
                    refetchTdR()
                    refetchFtdR()
                }
                setTimeout(() => {
                    toastUtil(
                        action === 'release'
                            ? 'Result Released'
                            : 'Result Withheld',
                        successMessage,
                        'success',
                    )
                }, 1000)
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
                      'Result released successfully',
                      'Result release failed',
                  )
                : handleResultMutation(
                      'withhold',
                      'Result withheld successfully',
                      'Result withholding failed',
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
                <div className="flex items-center space-x-[10px] md:space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiDownload />}
                        onClick={() => handlePrint()}
                        loading={loading}
                    >
                        Image
                    </Button>
                    <Button
                        size="md"
                        variant="solid"
                        icon={<VscFilePdf />}
                        onClick={() => handlePrintPDF()}
                        loading={loading}
                    >
                        PDF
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
                            <div className="">
                                {resultStatus && (
                                    <TagComp
                                        value={
                                            resultStatus === 'released'
                                                ? 'Result Released'
                                                : resultStatus ===
                                                    'not-released'
                                                  ? 'Not Released'
                                                  : 'Result Withheld'
                                        }
                                        state={
                                            resultStatus === 'released'
                                                ? 'Success'
                                                : resultStatus ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {!resultStatus && (
                                    <TagComp
                                        value={`Not Computed`}
                                        state="Error"
                                    />
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FirstHalfHeader
