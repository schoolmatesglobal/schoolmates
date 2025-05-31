import { TagComp } from '@/components/my_components/TagComp'
import { Skeleton, Switcher } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom, useAtomValue } from 'jotai'
import { useCallback, useEffect } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { useCompute } from '../../../util/useCompute'
import {
    resultStatusAtom,
    resultStatusCheckAtom,
    selectedStudentAtom,
} from '../../../util/store'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const resultStatus = useAtomValue(resultStatusAtom)
    const [resultChecked, setResultChecked] = useAtom(resultStatusCheckAtom)

    const { releaseResult, withholdResult, getDynamicMidTermResult } = useCompute()

    const handleResultMutation = (
        action: 'release' | 'withhold',
        successMessage: string,
        errorMessage: string,
    ) => {
        const mutation =
            action === 'release' ? releaseResult.mutate : withholdResult.mutate
        mutation(undefined, {
            onSuccess: () => {
                getDynamicMidTermResult.refetch()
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
        [setResultChecked],
    )

    // useEffect(() => {
    //     setResultChecked(resultStatus === 'released')
    // }, [resultStatus])

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[10px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <h4>
                        {' '}
                        {selectedStudent?.firstname
                            ? toSentenceCase(selectedStudent.firstname)
                            : 'Student'}
                        {"'s Result"}
                    </h4>
                    {/* {subjectsLoading ? (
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
                            checkedContent={<BiLock className="text-lg" />}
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
                    )} */}
                </div>
                {subjectsLoading ? (
                    <Skeleton width={120} height={20} />
                ) : (
                    <TagComp
                        value={
                            resultStatus === 'released'
                                ? 'Released'
                                : resultStatus === 'not-released'
                                  ? 'Not Released'
                                  : 'Withheld'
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
        </div>
    )
}

export default FirstHalfHeader
