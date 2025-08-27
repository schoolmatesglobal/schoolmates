import { ConfirmDialog } from '@/components/shared'
import { Button, Card, Spinner } from '@/components/ui'
import { GetAssignmentD } from '@/services/api-types'
import React from 'react'
import { FaLongArrowAltDown, FaLongArrowAltUp } from 'react-icons/fa'
import { HiPencil, HiTrash } from 'react-icons/hi'
// import ModalLabel from './ModalLabel'

interface ObjectiveQuestionCardProps {
    question: GetAssignmentD
    onEdit: (questionId: string) => void
    onDelete: (questionId: string) => void
    onMoveUp?: (questionId: string) => void
    onMoveDown?: (questionId: string) => void
    showDeleteConfirm: boolean
    setShowDeleteConfirm: (boolean) => void
    isPendingDeleteAssignment: boolean
    isFirst?: boolean
    isLast?: boolean
    moveLoading?: boolean
}

const ObjectiveQuestionCard: React.FC<ObjectiveQuestionCardProps> = ({
    question,
    onEdit,
    onDelete,
    onMoveUp,
    onMoveDown,
    showDeleteConfirm,
    setShowDeleteConfirm,
    isPendingDeleteAssignment,
    isFirst = false,
    isLast = false,
    moveLoading = false,
}) => {
    // const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const handleEdit = () => {
        onEdit(question.id)
    }

    const handleDelete = () => {
        setShowDeleteConfirm(true)
    }

    const handleMoveUp = () => {
        if (onMoveUp && !isFirst) {
            onMoveUp(question.id)
        }
    }

    const handleMoveDown = () => {
        if (onMoveDown && !isLast) {
            onMoveDown(question.id)
        }
    }

    const confirmDelete = () => {
        onDelete(question.id)
        // setShowDeleteConfirm(false)
    }

    const cancelDelete = () => {
        setShowDeleteConfirm(false)
    }

    return (
        <>
            <Card className="w-full mb-4 px-[0px] py-[0px] md:p-0 shadow-sm hover:shadow-lg duration-300">
                <div className="space-y-4 mb-4">
                    <p className="font-medium text-[18px] md:text-[16px]/[20px] text-gray-900 mb-2 break-all overflow-wrap-anywhere">
                        {moveLoading ? (
                            <Spinner className="inline-block mr-2" size="sm" />
                        ) : (
                            `${question.attributes.question_number}. `
                        )}
                        {question.attributes.question}
                    </p>

                    <div className="space-y-2">
                        {[
                            question.attributes.option1,
                            question.attributes.option2,
                            question.attributes.option3,
                            question.attributes.option4,
                        ].map((option, index) => (
                            <div
                                key={index}
                                className={`flex items-center gap-3 p-2 rounded ${
                                    option === question.attributes.answer
                                        ? 'bg-green-50 border border-green-200'
                                        : 'bg-gray-50'
                                }`}
                            >
                                <span className="w-6 h-6 rounded-full bg-white border border-gray-300 flex items-center justify-center text-sm font-medium">
                                    {String.fromCharCode(65 + index)}
                                </span>
                                <span className="text-gray-700">{option}</span>
                                {option === question.attributes.answer && (
                                    <>
                                        <span className=" md:hidden ml-auto text-green-600 text-sm font-medium">
                                            ✓
                                        </span>
                                        <span className="ml-auto md:inline hidden text-green-600 text-sm font-medium">
                                            ✓ Correct
                                        </span>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:justify-between md:items-center ">
                    <div className="flex items-center gap-2 font-semibold">
                        {/* <span className="text-sm font-medium text-gray-500">
                            Question {question.attributes.question_number}
                        </span> */}
                        {/* <span className="text-sm text-gray-400">•</span> */}
                        <span className="text-sm  text-blue-800">
                            {question.attributes.question_mark} marks
                        </span>
                        <span className="text-sm text-gray-400">•</span>
                        <span
                            className={`text-sm  ${
                                question.attributes.status === 'published'
                                    ? 'text-green-600'
                                    : 'text-orange-600'
                            }`}
                        >
                            {question.attributes.status}
                        </span>
                    </div>
                    <div className="flex items-center justify-between md:space-x-[20px]">
                        <div className="flex gap-1">
                            <Button
                                size="sm"
                                variant="default"
                                color="gray-600"
                                icon={<FaLongArrowAltUp />}
                                disabled={isFirst || moveLoading}
                                title="Move Up"
                                onClick={handleMoveUp}
                            />
                            <Button
                                size="sm"
                                variant="default"
                                color="gray-600"
                                icon={<FaLongArrowAltDown />}
                                disabled={isLast || moveLoading}
                                title="Move Down"
                                onClick={handleMoveDown}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                // variant="twoTone"
                                color="blue-600"
                                icon={<HiPencil />}
                                disabled={moveLoading}
                                onClick={handleEdit}
                            >
                                <span className="hidden md:inline">Edit</span>
                            </Button>
                            <Button
                                size="sm"
                                // variant="twoTone"
                                color="red-600"
                                icon={<HiTrash />}
                                disabled={moveLoading}
                                onClick={handleDelete}
                            >
                                <span className="hidden md:inline">Delete</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Delete Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showDeleteConfirm}
                type="danger"
                title="Confirm Delete"
                confirmButtonProps={{
                    loading: isPendingDeleteAssignment,
                }}
                onClose={cancelDelete}
                onRequestClose={cancelDelete}
                onCancel={cancelDelete}
                onConfirm={confirmDelete}
            >
                <p>
                    Are you sure you want to delete this question? This action
                    cannot be undone.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default ObjectiveQuestionCard
