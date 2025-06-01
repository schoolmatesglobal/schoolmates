import React, { useCallback, useEffect } from 'react'
import {
    assessment1Atom2,
    examAtom,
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

interface SecondHalfEndHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
}

const SecondHalfEndHeader: React.FC<SecondHalfEndHeaderProps> = ({
    subjectsLoading,
    handlePrint,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const resultStatus = useAtomValue(resultStatusAtom)
    const resultStatus2 = useAtomValue(resultStatusAtom2)
    const [resultChecked2, setResultChecked2] = useAtom(resultStatusCheckAtom2)
    const { isStudent } = useDesignation()
    const exam = useAtomValue(examAtom)
    const assessment1 = useAtomValue(assessment1Atom2)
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
        setResultChecked2(resultStatus2 === 'released')
    }, [resultStatus2])

    // console.log({ exam, assessment1 })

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
                                        !resultStatus ||
                                        !resultStatus2 ||
                                        releaseResult.isPending ||
                                        withholdResult.isPending
                                    }
                                    checked={resultChecked2}
                                    switcherClass={`${
                                        resultStatus2 === 'released'
                                            ? 'bg-green-500'
                                            : resultStatus2 === 'not-released'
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
                            <div className="flex items-center space-x-[10px]">
                                <TagComp
                                    value={
                                        resultStatus === 'released'
                                            ? 'Assess. Released'
                                            : resultStatus === 'not-released'
                                              ? 'Assess. Not Released'
                                              : 'Assess. Withheld'
                                    }
                                    state={
                                        resultStatus === 'released'
                                            ? 'Success'
                                            : resultStatus === 'not-released'
                                              ? 'Warning'
                                              : 'Error'
                                    }
                                />
                                <TagComp
                                    value={
                                        resultStatus2 === 'released'
                                            ? 'Exam Released'
                                            : resultStatus2 === 'not-released'
                                              ? 'Exam Not Released'
                                              : 'Exam Withheld'
                                    }
                                    state={
                                        resultStatus2 === 'released'
                                            ? 'Success'
                                            : resultStatus2 === 'not-released'
                                              ? 'Warning'
                                              : 'Error'
                                    }
                                />
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default SecondHalfEndHeader
