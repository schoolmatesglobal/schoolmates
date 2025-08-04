import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtomValue } from 'jotai'
import React from 'react'
import { HiDownload } from 'react-icons/hi'
import { VscFilePdf } from 'react-icons/vsc'
import {
    cognitiveDevelopmentAtom2,
    evaluationReportAtom2,
} from '../../../util/store'

interface Props {
    subjectsLoading: boolean
    handlePrint: () => void
    handlePrintPDF: () => void
    loading?: boolean
}

const SecondHalfHeader: React.FC<Props> = ({
    subjectsLoading,
    handlePrint,
    handlePrintPDF,
    loading = false,
}) => {
    // const selectedStudent = useAtomValue(selectedStudentAtom)
    const { isStudent } = useDesignation()

    const evaR = useAtomValue(evaluationReportAtom2)
    const cogD = useAtomValue(cognitiveDevelopmentAtom2)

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
                <div className="flex items-center space-x-[10px] md:space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiDownload />}
                        loading={loading}
                        onClick={() => handlePrint()}
                    >
                        Image
                    </Button>
                    <Button
                        size="md"
                        variant="solid"
                        icon={<VscFilePdf />}
                        loading={loading}
                        onClick={() => handlePrintPDF()}
                    >
                        PDF
                    </Button>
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

export default SecondHalfHeader
