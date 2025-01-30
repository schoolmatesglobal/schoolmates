import { Notification, Skeleton, Switcher, toast } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { useCallback, useEffect } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { useCompute } from '../../../util/hook'
import {
    selectedStudentAtom,
    resultStatusAtom,
    resultStatusCheckAtom,
} from '../../../util/store'
import { TagComp } from '../../TagComp'
import { notificationOptions } from '@/config'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const resultStatus = useAtomValue(resultStatusAtom)
    const [resultChecked, setResultChecked] = useAtom(resultStatusCheckAtom)

    // const user = useSessionUser((state) => state.user);

    const {
        releaseResult: {
            mutate: mutateReleaseResult,
            isPending: isPendingReleaseResult,
        },
        withholdResult: {
            mutate: mutateWithholdResult,
            isPending: isPendingWithholdResult,
        },
        getMidTermResult: { refetch: refetchMidTermResult },
    } = useCompute()

    const handleSwitchChange = useCallback(
        (checked: boolean) => {
            setResultChecked(checked)

            if (checked) {
                mutateReleaseResult(undefined, {
                    onSuccess: () => {
                        refetchMidTermResult()
                        toast.push(
                            <Notification
                                customIcon
                                closable
                                title="Result Released"
                                type="success"
                            >
                                <p className="text-[14px] text-white/80">
                                    First Half Result released successfully
                                </p>
                            </Notification>,
                            notificationOptions,
                        )
                    },
                    onError: (err) => {
                        console.log(err)
                        toast.push(
                            <Notification
                                customIcon
                                closable
                                title="Result Not Released"
                                type="danger"
                            >
                                <p className="text-[14px] text-white/80">
                                    First Half Result release failed
                                </p>
                            </Notification>,
                            notificationOptions,
                        )
                    },
                })
            } else {
                mutateWithholdResult(undefined, {
                    onSuccess: () => {
                        refetchMidTermResult()
                        toast.push(
                            <Notification
                                customIcon
                                closable
                                title="Result Withheld"
                                type="success"
                            >
                                <p className="text-[14px] text-white/80">
                                    First Half Result withheld successfully
                                </p>
                            </Notification>,
                            notificationOptions,
                        )
                    },
                    onError: (err) => {
                        console.log(err)
                        toast.push(
                            <Notification
                                customIcon
                                closable
                                title="Result Not Withheld"
                                type="danger"
                            >
                                <p className="text-[14px] text-white/80">
                                    First Half Result withholding failed
                                </p>
                            </Notification>,
                            notificationOptions,
                        )
                    },
                })
            }
        },
        [
            mutateReleaseResult,
            mutateWithholdResult,
            refetchMidTermResult,
            setResultChecked,
        ],
    )

    const renderSwitcher = () => {
        if (subjectsLoading) {
            return (
                <Skeleton
                    width={50}
                    height={28}
                    animation={true}
                    className="rounded-full"
                />
            )
        }

        return (
            <Switcher
                unCheckedContent={<BiLockOpen className="text-lg" />}
                checkedContent={<BiLock className="text-lg" />}
                disabled={
                    !resultStatus ||
                    isPendingReleaseResult ||
                    isPendingWithholdResult
                }
                checked={resultChecked}
                switcherClass={classNames({
                    'bg-green-500': resultStatus === 'released',
                    'bg-yellow-500': resultStatus === 'not-released',
                    'bg-gray-500': !resultStatus,
                })}
                onChange={handleSwitchChange}
            />
        )
    }

    const renderTag = () => {
        if (subjectsLoading) {
            return <Skeleton width={120} height={20} animation={true} />
        }

        let tagValue = 'Not Computed'
        let tagState: 'Warning' | 'Success' | 'Error' = 'Error'

        if (resultStatus === 'not-released') {
            tagValue = 'Not Released'
            tagState = 'Warning'
        } else if (resultStatus === 'released') {
            tagValue = 'Released'
            tagState = 'Success'
        } else if (resultStatus === 'withheld') {
            tagValue = 'Withheld'
            tagState = 'Error'
        }

        return <TagComp value={tagValue} state={tagState} />
    }

    useEffect(() => {
        if (resultStatus === 'not-released') {
            setResultChecked(false)
            // tagValue = 'Not Released'
            // tagState = 'Warning'
        } else if (resultStatus === 'released') {
            setResultChecked(true)
            // tagValue = 'Released'
            // tagState = 'Success'
        } else if (resultStatus === 'withheld') {
            setResultChecked(false)
            // tagValue = 'Withheld'
            // tagState = 'Error'
        }
    }, [resultStatus])

    console.log({ resultStatus, resultChecked })

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[10px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <h4>
                        {selectedStudent?.firstname
                            ? toSentenceCase(selectedStudent.firstname)
                            : 'Student'}
                        {"'s Result"}
                    </h4>
                    {renderSwitcher()}
                </div>

                {renderTag()}
            </div>
        </div>
    )
}

export default FirstHalfHeader
