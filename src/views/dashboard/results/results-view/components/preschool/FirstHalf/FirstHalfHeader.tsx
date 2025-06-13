import { Button, Skeleton } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import React, { useEffect } from 'react'
import { IoPrintOutline } from 'react-icons/io5'
import {
    cognitiveDevelopmentAtom,
    evaluationReportAtom,
    selectedStudentAtom,
} from '../../../util/store'
import { useDesignation } from '@/utils/useDesignation'
import { TagComp } from '@/components/my_components/TagComp'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
    handlePrint: () => void
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
    handlePrint,
}) => {
    const { isStudent } = useDesignation()

    // const selectedStudent = useAtomValue(selectedStudentAtom)

    const evaR = useAtomValue(evaluationReportAtom)
    const cogD = useAtomValue(cognitiveDevelopmentAtom)

    const notComputed = evaR?.length === 0 && cogD?.length === 0


    // console.log({
    //     tagValues,
    //     resultChecked,
    //     resultStatus,
    //     resultData,
    //     selectedStudent,
    // })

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
                    {/* {!isStudent && (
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
                    )} */}
                </div>
                {!isStudent && (
                    <div>
                        {subjectsLoading ? (
                            <Skeleton width={120} height={20} />
                        ) : (
                            <div className="">
                                <TagComp
                                    value={
                                        notComputed
                                            ? 'Not Computed'
                                            : 'Computed'
                                    }
                                    state={notComputed ? 'Error' : 'Success'}
                                />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FirstHalfHeader
