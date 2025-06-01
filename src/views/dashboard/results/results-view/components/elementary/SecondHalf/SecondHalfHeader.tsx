import React, { useCallback, useEffect } from 'react'
import {
    assess1StatusAtom,
    assess2StatusAtom,
    assess3StatusAtom,
    assessment1Atom2,
    examAtom,
    examStatusAtom,
    midtermStatusAtom,
    resultStatusAtom,
    resultStatusAtom2,
    resultStatusCheckAtom,
    resultStatusCheckAtom2,
    selectedStudentAtom,
} from '../../../util/store'
import { useAtom, useAtomValue } from 'jotai'
import { useView } from '../../../util/useView'
import { Button, Skeleton, Switcher } from '@/components/ui'
import { IoPrintOutline } from 'react-icons/io5'
import { TagComp } from '@/components/my_components/TagComp'
import { useDesignation } from '@/utils/useDesignation'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { toastUtil } from '@/utils/toastUtil'

interface SecondHalfHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
}

const SecondHalfHeader: React.FC<SecondHalfHeaderProps> = ({
    subjectsLoading,
    handlePrint,
}) => {
    const midtermStatus = useAtomValue(midtermStatusAtom)
    const examStatus = useAtomValue(examStatusAtom)
    const assess1Status = useAtomValue(assess1StatusAtom)
    const assess2Status = useAtomValue(assess2StatusAtom)
    const assess3Status = useAtomValue(assess3StatusAtom)

    const [resultChecked2, setResultChecked2] = useAtom(resultStatusCheckAtom2)
    const { isStudent } = useDesignation()
    // const exam = useAtomValue(examAtom)
    // const assessment1 = useAtomValue(assessment1Atom2)
    const { releaseResult, withholdResult, getEndOfTermResult } = useView()

    const handleResultMutation = (
        action: 'release' | 'withhold',
        successMessage: string,
        errorMessage: string,
    ) => {
        const mutation =
            action === 'release' ? releaseResult.mutate : withholdResult.mutate
        mutation(undefined, {
            onSuccess: () => {
                getEndOfTermResult.refetch()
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
                      'Second half result released successfully',
                      'Second half result release failed',
                  )
                : handleResultMutation(
                      'withhold',
                      'second half result withheld successfully',
                      'second half result withholding failed',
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
                {!isStudent && (
                    <>
                        {subjectsLoading ? (
                            <Skeleton width={120} height={20} />
                        ) : (
                            <div className="flex flex-col  space-y-[10px] md:items-end lg:space-y-0 lg:flex-row lg:items-center lg:space-x-[10px]">
                                {midtermStatus && (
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
                                {assess1Status && (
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
                                {assess2Status && (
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
                                {assess3Status && (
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
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default SecondHalfHeader
