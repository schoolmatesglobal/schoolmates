import { toSentenceCase } from '@/utils/logics'
import { useAtomValue } from 'jotai'
import {
    selectedStudentAtom
} from '../../../util/store'

interface FirstHalfHeaderProps {
    subjectsLoading: boolean
}

const FirstHalfHeader: React.FC<FirstHalfHeaderProps> = ({
    subjectsLoading,
}) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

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
            </div>
        </div>
    )
}

export default FirstHalfHeader
