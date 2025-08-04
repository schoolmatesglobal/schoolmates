import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton, Switcher } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import React, { useCallback, useEffect } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { HiDownload, HiPrinter } from 'react-icons/hi'
// import { VscFilePdf } from 'react-icons/vsc'
import {
    assess1StatusAtom,
    assess2StatusAtom,
    assess3StatusAtom,
    assess4StatusAtom,
    examStatusAtom,
    midtermStatusAtom,
    resultStatusCheckAtom2,
    scoreSettingsAtom,
} from '../../../util/store'
import { useView } from '../../../util/useView'

interface SecondHalfHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
    handlePrintPDF: () => void
    loading?: boolean
}

const SecondHalfEndHeader: React.FC<SecondHalfHeaderProps> = ({
    subjectsLoading,
    handlePrint,
    handlePrintPDF,
    loading = false,
}) => {
    const midtermStatus = useAtomValue(midtermStatusAtom)
    const examStatus = useAtomValue(examStatusAtom)
    const assess1Status = useAtomValue(assess1StatusAtom)
    const assess2Status = useAtomValue(assess2StatusAtom)
    const assess3Status = useAtomValue(assess3StatusAtom)
    const assess4Status = useAtomValue(assess4StatusAtom)

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const is40 = scoreSettings?.is_default === 1
    const is2020 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 3
    const is201010 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 4
    const is10101010 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 5

    const StatusSkeletonArray = () => {
        if (is40) {
            return [0, 0]
        } else if (is2020) {
            return [0, 0, 0]
        } else if (is201010) {
            return [0, 0, 0, 0]
        } else if (is10101010) {
            return [0, 0, 0, 0, 0]
        }
    }

    const [resultChecked2, setResultChecked2] = useAtom(resultStatusCheckAtom2)
    const { isStudent } = useDesignation()
    // const exam = useAtomValue(examAtom)
    // const assessment1 = useAtomValue(assessment1Atom2)
    const { releaseResult, withholdResult, getDynamicEndTermResult } = useView()

    const handleResultMutation = (
        action: 'release' | 'withhold',
        successMessage: string,
        errorMessage: string,
    ) => {
        const mutation =
            action === 'release' ? releaseResult.mutate : withholdResult.mutate
        mutation(undefined, {
            onSuccess: () => {
                getDynamicEndTermResult.refetch()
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
            setResultChecked2(checked)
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
        [setResultChecked2],
    )

    useEffect(() => {
        setResultChecked2(examStatus === 'released')
    }, [examStatus])

    // console.log({
    //     midtermStatus,
    //     examStatus,
    //     assess1Status,
    //     assess2Status,
    //     assess3Status,
    // })

    // useEffect(() => {
    //     setResultChecked(resultStatus === 'released')
    // }, [resultStatus])

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="w-full">
                <div className="flex items-center space-x-[20px]">
                    <div className="flex items-center space-x-2">
                        <Button
                            size="md"
                            variant="solid"
                            icon={<HiDownload />}
                            loading={loading}
                            onClick={() => handlePrint()}
                        >
                            Save
                        </Button>
                        <Button
                            size="md"
                            variant="solid"
                            icon={<HiPrinter />}
                            loading={loading}
                            onClick={() => handlePrintPDF()}
                        >
                            Print
                        </Button>
                    </div>
                    {!isStudent && (
                        <>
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
                                        !examStatus ||
                                        releaseResult.isPending ||
                                        withholdResult.isPending
                                    }
                                    checked={resultChecked2}
                                    switcherClass={`${
                                        examStatus === 'released'
                                            ? 'bg-green-500'
                                            : examStatus === 'not-released'
                                              ? 'bg-yellow-500'
                                              : 'bg-gray-500'
                                    }`}
                                    onChange={handleSwitchChange}
                                />
                            )}
                        </>
                    )}
                </div>
            </div>
            <div className="w-full mt-[20px]">
                {!isStudent && (
                    <>
                        {subjectsLoading ? (
                            <div className="flex flex-wrap gap-[10px]">
                                {StatusSkeletonArray()?.map((_, index) => (
                                    <Skeleton
                                        key={index}
                                        width={130}
                                        height={20}
                                        className="mb-2"
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-[10px]">
                                {is40 && midtermStatus && (
                                    <TagComp
                                        value={
                                            midtermStatus === 'released'
                                                ? 'Midterm Released'
                                                : midtermStatus ===
                                                    'not-released'
                                                  ? 'Midterm Not Released'
                                                  : 'Midterm Withheld'
                                        }
                                        state={
                                            midtermStatus === 'released'
                                                ? 'Success'
                                                : midtermStatus ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {is40 && !midtermStatus && (
                                    <TagComp
                                        value="Midterm Not Computed"
                                        state="Error"
                                    />
                                )}
                                {!is40 && assess1Status && (
                                    <TagComp
                                        value={
                                            assess1Status === 'released'
                                                ? 'Assess. 1 Released'
                                                : assess1Status ===
                                                    'not-released'
                                                  ? 'Assess. 1 Not Released'
                                                  : 'Assess. 1 Withheld'
                                        }
                                        state={
                                            assess1Status === 'released'
                                                ? 'Success'
                                                : assess1Status ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {!is40 && !assess1Status && (
                                    <TagComp
                                        value="Assess. 1 Not Computed"
                                        state="Error"
                                    />
                                )}
                                {!is40 && assess2Status && (
                                    <TagComp
                                        value={
                                            assess2Status === 'released'
                                                ? 'Assess. 2 Released'
                                                : assess2Status ===
                                                    'not-released'
                                                  ? 'Assess. 2 Not Released'
                                                  : 'Assess. 2 Withheld'
                                        }
                                        state={
                                            assess2Status === 'released'
                                                ? 'Success'
                                                : assess2Status ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {!is40 && !assess2Status && (
                                    <TagComp
                                        value="Assess. 2 Not Computed"
                                        state="Error"
                                    />
                                )}
                                {(is201010 || is10101010) && assess3Status && (
                                    <TagComp
                                        value={
                                            assess3Status === 'released'
                                                ? 'Assess. 3 Released'
                                                : assess3Status ===
                                                    'not-released'
                                                  ? 'Assess. 3 Not Released'
                                                  : 'Assess. 3 Withheld'
                                        }
                                        state={
                                            assess3Status === 'released'
                                                ? 'Success'
                                                : assess3Status ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {(is201010 || is10101010) && !assess3Status && (
                                    <TagComp
                                        value="Assess. 3 Not Computed"
                                        state="Error"
                                    />
                                )}
                                {is10101010 && assess4Status && (
                                    <TagComp
                                        value={
                                            assess4Status === 'released'
                                                ? 'Assess. 4 Released'
                                                : assess4Status ===
                                                    'not-released'
                                                  ? 'Assess. 4 Not Released'
                                                  : 'Assess. 4 Withheld'
                                        }
                                        state={
                                            assess4Status === 'released'
                                                ? 'Success'
                                                : assess4Status ===
                                                    'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {is10101010 && !assess4Status && (
                                    <TagComp
                                        value="Assess. 4 Not Computed"
                                        state="Error"
                                    />
                                )}
                                {examStatus && (
                                    <TagComp
                                        value={
                                            examStatus === 'released'
                                                ? 'Exam Released'
                                                : examStatus === 'not-released'
                                                  ? 'Exam Not Released'
                                                  : 'Exam Withheld'
                                        }
                                        state={
                                            examStatus === 'released'
                                                ? 'Success'
                                                : examStatus === 'not-released'
                                                  ? 'Warning'
                                                  : 'Error'
                                        }
                                    />
                                )}
                                {!examStatus && (
                                    <TagComp
                                        value="Exam Not Computed"
                                        state="Error"
                                    />
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default SecondHalfEndHeader
