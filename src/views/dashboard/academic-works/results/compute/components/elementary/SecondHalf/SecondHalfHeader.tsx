import { TagComp } from '@/components/my_components/TagComp'
import { Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useAtomValue } from 'jotai'
import { resultStatusAtom2, selectedStudentAtom } from '../../../util/store'

interface SecondHalfHeaderProps {
    subjectsLoading: boolean
}

const FirstHalfHeader: React.FC<SecondHalfHeaderProps> = ({
    subjectsLoading,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const resultStatus = useAtomValue(resultStatusAtom2)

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
                </div>
                {subjectsLoading ? (
                    <Skeleton width={120} height={20} />
                ) : (
                    <div>
                        {resultStatus && (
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
                        {!resultStatus && (
                            <TagComp value={`Not Computed`} state="Error" />
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default FirstHalfHeader
