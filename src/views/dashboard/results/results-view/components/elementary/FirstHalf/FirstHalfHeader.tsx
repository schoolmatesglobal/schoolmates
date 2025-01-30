import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import React, { useEffect } from 'react'
import { IoPrintOutline } from 'react-icons/io5'
import { useView } from '../../../util/hook'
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

    // const { releaseResult, withholdResult, getMidTermResult } = useView()

    useEffect(() => {
        setResultChecked(resultStatus === 'released')
    }, [resultStatus])

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[10px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<IoPrintOutline />}
                        // onClick={() => setPtsModal(true)}
                    >
                        Print
                    </Button>
                </div>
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
        </div>
    )
}

export default FirstHalfHeader
