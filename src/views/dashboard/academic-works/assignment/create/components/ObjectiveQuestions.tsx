import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Input, Spinner, Switcher } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { useHome } from '../../../../Home/util/useHome'
import {
    editingQuestionIdAtom,
    isEditModeAtom,
    isModalOpenAtom,
    isPreviewModeAtom,
    questionDataAtom,
} from '../util/store'
import { useCreate } from '../util/useCreate'
import ModalLabel from './ModalLabel'
import ObjectiveQuestionCard from './ObjectiveQuestionCard'
import { HiPlus } from 'react-icons/hi'

interface ObjectiveQuestionsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
    weekOptions: { value: string; label: string }[]
    triggerAdd?: boolean
    onTriggerReset?: () => void
}

const ObjectiveQuestions = ({
    selectedWeek,
    selectedSubject,
    selectedType,
    weekOptions,
    triggerAdd,
    onTriggerReset,
}: ObjectiveQuestionsProps) => {
    const [isModalOpen, setIsModalOpen] = useAtom(isModalOpenAtom)
    const [isPreviewMode, setIsPreviewMode] = useAtom(isPreviewModeAtom)
    const [questionData, setQuestionData] = useAtom(questionDataAtom)
    const [isEditMode, setIsEditMode] = useAtom(isEditModeAtom)
    const [editingQuestionId, setEditingQuestionId] = useAtom(
        editingQuestionIdAtom,
    )
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const [isPublished, setIsPublished] = useState(false)
    const [questionStatus, setQuestionStatus] = useState('unpublished')

    const {
        addObjectiveAssignment: {
            mutate: addObjectiveAssignment,
            isPending: isPendingAddAssignment,
        },
        getAssignment: {
            data: assignmentData,
            isLoading: isLoadingAssignment,
            refetch: refetchAssignment,
        },
        editObjectiveAssignment: {
            mutate: editObjectiveAssignment,
            isPending: isPendingEditAssignment,
        },
        deleteAssignment: {
            mutate: deleteAssignment,
            isPending: isPendingDeleteAssignment,
        },
        publishAssignment: {
            mutate: publishAssignment,
            isPending: isPendingPublishAssignment,
        },
    } = useCreate()

    const {
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
    } = useHome()

    const allLoading = isLoadingAssignment || isPendingAddAssignment

    const handleAddQuestion = () => {
        // Get existing mark from first question if any questions exist
        const existingMark =
            assignmentData && assignmentData.length > 0
                ? assignmentData[0].attributes.question_mark.toString()
                : questionData.mark

        // Reset question data with prefilled mark
        setQuestionData({
            question: '',
            options: ['', '', '', ''],
            correctAnswer: '',
            mark: existingMark,
        })

        // Reset question status to unpublished for new questions
        setQuestionStatus('unpublished')

        setIsModalOpen(true)
        setIsPreviewMode(false)
    }

    // Watch for triggerAdd changes from parent
    useEffect(() => {
        if (triggerAdd === true) {
            handleAddQuestion()
            // Reset the trigger after handling
            onTriggerReset?.()
        }
    }, [triggerAdd, onTriggerReset])

    const handleAddObjectiveQuestion = () => {
        // Calculate next question number based on existing questions
        const existingQuestionsCount = assignmentData?.length || 0
        const nextQuestionNumber = existingQuestionsCount + 1

        // Get the actual text of the correct answer
        const correctAnswerIndex = questionData.correctAnswer.charCodeAt(0) - 65 // Convert A,B,C,D to 0,1,2,3
        const correctAnswerText = questionData.options[correctAnswerIndex]

        // Prepare payload according to API requirements
        const payload = [
            {
                term: currentAcademicPeriod?.term,
                period: currentAcademicPeriod?.period,
                session: currentAcademicPeriod?.session,
                week: selectedWeek,
                question_type: selectedType,
                question: questionData.question,
                answer: correctAnswerText,
                // subject_id: Number(1),
                subject_id: Number(selectedSubject),
                option1: questionData.options[0],
                option2: questionData.options[1],
                option3: questionData.options[2],
                option4: questionData.options[3],
                total_question: Number(1), // Single question for now
                total_mark: Number(questionData.mark),
                question_mark: Number(questionData.mark),
                question_number: Number(nextQuestionNumber),
            },
        ]

        addObjectiveAssignment(payload, {
            onSuccess: () => {
                // Refetch assignments
                refetchAssignment()
                // Show success toast
                setTimeout(() => {
                    toastUtil(
                        'Question Added',
                        'Objective assignment question added successfully',
                        'success',
                    )
                }, 1000)
                // Close modal and reset form
                handleCloseModal()
                setQuestionData({
                    question: '',
                    options: ['', '', '', ''],
                    correctAnswer: '',
                    mark: '',
                })
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                // Show error toast
                setTimeout(() => {
                    const errorMessage =
                        error?.response?.data?.message ||
                        error?.message ||
                        'Failed to add question'
                    toastUtil('Error', errorMessage, 'danger')
                }, 1000)
            },
        })
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setIsPreviewMode(false)
        setIsEditMode(false)
        setEditingQuestionId('')
        // Reset form data
        setQuestionData({
            question: '',
            options: ['', '', '', ''],
            correctAnswer: '',
            mark: '',
        })
        // Reset question status
        setQuestionStatus('unpublished')
    }

    const handlePreview = () => {
        setIsPreviewMode(true)
    }

    const handleBack = () => {
        setIsPreviewMode(false)
    }

    const handleOptionChange = (index: number, value: string) => {
        const newOptions = [...questionData.options]
        newOptions[index] = value
        setQuestionData({ ...questionData, options: newOptions })
    }

    const handleEditQuestion = (questionId: string) => {
        const questionToEdit = assignmentData?.find((q) => q.id === questionId)
        if (!questionToEdit) return

        // Get the options array
        const options = [
            questionToEdit.attributes.option1,
            questionToEdit.attributes.option2,
            questionToEdit.attributes.option3,
            questionToEdit.attributes.option4,
        ]

        // Find which option matches the stored answer and convert to alphabet
        const answerIndex = options.findIndex(
            (option) => option === questionToEdit.attributes.answer,
        )
        const correctAnswerAlphabet =
            answerIndex !== -1 ? String.fromCharCode(65 + answerIndex) : 'A'

        // Populate modal with existing question data
        setQuestionData({
            question: questionToEdit.attributes.question,
            options: options,
            correctAnswer: correctAnswerAlphabet,
            mark: questionToEdit.attributes.question_mark,
        })

        // Initialize question status based on existing question
        setQuestionStatus(questionToEdit.attributes.status || 'unpublished')

        // Set edit mode and open modal
        setIsEditMode(true)
        setEditingQuestionId(questionId)
        setIsModalOpen(true)
        setIsPreviewMode(false)
    }

    const handleSaveEditedQuestion = () => {
        const existingQuestions = assignmentData || []

        // Get the actual text of the correct answer
        const correctAnswerIndex = questionData.correctAnswer.charCodeAt(0) - 65 // Convert A,B,C,D to 0,1,2,3
        const correctAnswerText = questionData.options[correctAnswerIndex]

        // For objective questions, all questions should have the same mark
        // So we update all questions with the new mark from the edited question
        const updatedQuestions = existingQuestions.map((q) => {
            if (q.id === editingQuestionId) {
                // This is the question being edited
                return {
                    id: q.id,
                    question: questionData.question,
                    answer: correctAnswerText,
                    question_number: q.attributes.question_number,
                    question_mark: questionData.mark, // Use the new mark
                    option1: questionData.options[0],
                    option2: questionData.options[1],
                    option3: questionData.options[2],
                    option4: questionData.options[3],
                    status: questionStatus, // Use the updated status from switcher
                }
            } else {
                // Other questions get the same mark as the edited question
                return {
                    id: q.id,
                    question: q.attributes.question,
                    answer: q.attributes.answer,
                    question_number: q.attributes.question_number,
                    question_mark: questionData.mark, // Synchronized mark
                    option1: q.attributes.option1,
                    option2: q.attributes.option2,
                    option3: q.attributes.option3,
                    option4: q.attributes.option4,
                    status: q.attributes.status,
                }
            }
        })

        editObjectiveAssignment(updatedQuestions, {
            onSuccess: () => {
                refetchAssignment()
                toastUtil(
                    'Question Updated',
                    'Question updated successfully. All questions now have the same mark.',
                    'success',
                )
                handleCloseModal()
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to update question'
                toastUtil('Error', errorMessage, 'danger')
            },
        })
    }

    const handleDeleteQuestion = (questionId: string) => {
        // Find the question being deleted to get its question_number
        const questionToDelete = assignmentData?.find(
            (q) => q.id === questionId,
        )
        if (!questionToDelete) return

        const deletedQuestionNumber =
            questionToDelete.attributes.question_number

        deleteAssignment(questionId, {
            onSuccess: () => {
                // After successful deletion, renumber the remaining questions
                const remainingQuestions =
                    assignmentData?.filter((q) => q.id !== questionId) || []

                // Update question numbers for questions that come after the deleted one
                const updatedQuestions = remainingQuestions.map((q) => {
                    if (
                        Number(q.attributes.question_number) >
                        Number(deletedQuestionNumber)
                    ) {
                        return {
                            id: q.id,
                            question: q.attributes.question,
                            answer: q.attributes.answer,
                            question_number:
                                Number(q.attributes.question_number) - 1, // Decrement by 1
                            question_mark: q.attributes.question_mark,
                            option1: q.attributes.option1,
                            option2: q.attributes.option2,
                            option3: q.attributes.option3,
                            option4: q.attributes.option4,
                            status: q.attributes.status,
                        }
                    }
                    // Questions with lower numbers remain unchanged
                    return {
                        id: q.id,
                        question: q.attributes.question,
                        answer: q.attributes.answer,
                        question_number: Number(q.attributes.question_number),
                        question_mark: q.attributes.question_mark,
                        option1: q.attributes.option1,
                        option2: q.attributes.option2,
                        option3: q.attributes.option3,
                        option4: q.attributes.option4,
                        status: q.attributes.status,
                    }
                })

                // If there are questions to renumber, update them
                if (
                    updatedQuestions.some(
                        (q) =>
                            q.question_number !==
                            Number(
                                assignmentData?.find((orig) => orig.id === q.id)
                                    ?.attributes.question_number,
                            ),
                    )
                ) {
                    editObjectiveAssignment(updatedQuestions, {
                        onSuccess: () => {
                            refetchAssignment()
                            setShowDeleteConfirm(false)
                            toastUtil(
                                'Question Deleted',
                                'Question deleted successfully and remaining questions renumbered',
                                'success',
                            )
                        },
                        //eslint-disable-next-line
                        onError: (error: any) => {
                            const errorMessage =
                                error?.response?.data?.message ||
                                error?.message ||
                                'Failed to renumber questions after deletion'
                            toastUtil('Error', errorMessage, 'danger')
                        },
                    })
                } else {
                    // No renumbering needed, just refetch
                    refetchAssignment()
                    setShowDeleteConfirm(false)
                    toastUtil(
                        'Question Deleted',
                        'Question deleted successfully',
                        'success',
                    )
                }
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to delete question'
                toastUtil('Error', errorMessage, 'danger')
            },
        })
    }

    const handleMoveQuestionUp = (questionId: string) => {
        if (!assignmentData) return

        const currentIndex = assignmentData.findIndex(
            (q) => q.id === questionId,
        )
        if (currentIndex <= 0) return // Can't move up if it's the first question

        // Create a new array with swapped positions
        const reorderedQuestions = [...assignmentData]
        const temp = reorderedQuestions[currentIndex]
        reorderedQuestions[currentIndex] = reorderedQuestions[currentIndex - 1]
        reorderedQuestions[currentIndex - 1] = temp

        // Update question numbers - flatten the structure to match API expectations
        const updatedQuestions = reorderedQuestions.map((question, index) => ({
            id: question.id,
            question: question.attributes.question,
            answer: question.attributes.answer,
            question_number: index + 1,
            question_mark: question.attributes.question_mark,
            option1: question.attributes.option1,
            option2: question.attributes.option2,
            option3: question.attributes.option3,
            option4: question.attributes.option4,
            status: question.attributes.status,
        }))

        // Submit the reordered questions
        editObjectiveAssignment(updatedQuestions, {
            onSuccess: () => {
                refetchAssignment()
                toastUtil(
                    'Question Moved',
                    `Question moved to position ${currentIndex}`,
                    'success',
                )
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to move question'
                toastUtil('Error', errorMessage, 'danger')
            },
        })
    }

    const handleMoveQuestionDown = (questionId: string) => {
        if (!assignmentData) return

        const currentIndex = assignmentData.findIndex(
            (q) => q.id === questionId,
        )
        if (currentIndex >= assignmentData.length - 1) return // Can't move down if it's the last question

        // Create a new array with swapped positions
        const reorderedQuestions = [...assignmentData]
        const temp = reorderedQuestions[currentIndex]
        reorderedQuestions[currentIndex] = reorderedQuestions[currentIndex + 1]
        reorderedQuestions[currentIndex + 1] = temp

        // Update question numbers - flatten the structure to match API expectations
        const updatedQuestions = reorderedQuestions.map((question, index) => ({
            id: question.id,
            question: question.attributes.question,
            answer: question.attributes.answer,
            question_number: index + 1,
            question_mark: question.attributes.question_mark,
            option1: question.attributes.option1,
            option2: question.attributes.option2,
            option3: question.attributes.option3,
            option4: question.attributes.option4,
            status: question.attributes.status,
        }))

        // Submit the reordered questions
        editObjectiveAssignment(updatedQuestions, {
            onSuccess: () => {
                refetchAssignment()
                toastUtil(
                    'Question Moved',
                    `Question moved to position ${currentIndex + 2}`,
                    'success',
                )
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to move question'
                toastUtil('Error', errorMessage, 'danger')
            },
        })
    }

    // Handle publish/unpublish toggle
    const handlePublishToggle = (checked: boolean) => {
        setIsPublished(checked)

        const payload = {
            term: currentAcademicPeriod?.term || '',
            period: currentAcademicPeriod?.period || '',
            session: currentAcademicPeriod?.session || '',
            question_type: selectedType || '',
            week: selectedWeek || '',
            is_publish: checked ? 1 : 0,
        }

        publishAssignment(payload, {
            onSuccess: () => {
                refetchAssignment()
                toastUtil(
                    checked ? 'Questions Published' : 'Questions Unpublished',
                    checked
                        ? 'All questions have been published successfully'
                        : 'All questions have been unpublished successfully',
                    'success',
                )
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to update publish status'
                toastUtil('Error', errorMessage, 'danger')
                // Revert the state on error
                setIsPublished(!checked)
            },
        })
    }

    // Check if all questions are published to set switcher state
    useEffect(() => {
        if (assignmentData && assignmentData.length > 0) {
            const allPublished = assignmentData.every(
                (question) => question.attributes.status === 'published',
            )
            setIsPublished(allPublished)
        } else {
            setIsPublished(false)
        }
    }, [assignmentData])

    const isFormValid = () => {
        return (
            questionData.question.trim() !== '' &&
            questionData.options.every((option) => option.trim() !== '') &&
            questionData.correctAnswer !== '' &&
            questionData.mark !== ''
        )
    }

    const getModalTitle = () => {
        if (isEditMode && editingQuestionId) {
            // Get data from the fetched assignment when editing
            const questionToEdit = assignmentData?.find(
                (q) => q.id === editingQuestionId,
            )
            if (questionToEdit) {
                const week = `${toSentenceCase(questionToEdit.attributes.week)}`
                const type = toSentenceCase(
                    questionToEdit.attributes.question_type,
                )
                const subject = questionToEdit.attributes.subject
                return `Q${questionToEdit.attributes.question_number} - ${subject} (${week} - ${type}) `
            }
        }

        // Default behavior for create mode
        const week =
            weekOptions.find((w) => w.value === selectedWeek)?.label || ''
        const type = toSentenceCase(selectedType)

        // Calculate next question number based on existing questions
        const existingQuestionsCount = assignmentData?.length || 0
        const nextQuestionNumber = existingQuestionsCount + 1

        return `Q${nextQuestionNumber} - ${week} - ${type}`
    }

    // Get hint text for empty state
    const getHintText = () => {
        return 'Create Objective Assignment'
    }

    return (
        <>
            {/* Questions Content */}
            <div className="flex-1 min-h-[300px] py-6">
                {allLoading ? (
                    /* Loading State */
                    <div className="flex items-center justify-center min-h-[200px]">
                        <div className="text-center flex flex-col justify-center items-center">
                            <Spinner enableTheme={false} size={40} />
                            <p className="text-gray-500 mt-[20px]">
                                Loading questions...
                            </p>
                        </div>
                    </div>
                ) : assignmentData && assignmentData.length > 0 ? (
                    /* Display Questions */
                    <div className="space-y-4">
                        <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                                    <div className="flex items-center gap-3">
                                        {/* Total Questions */}
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-800">
                                                {assignmentData.length}
                                            </div>
                                            <div className="text-xs text-blue-800 font-medium">
                                                Questions
                                            </div>
                                        </div>
                                        {/* Divider */}
                                        <div className="w-px h-8 bg-blue-200"></div>
                                        {/* Total Marks */}
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-800">
                                                {assignmentData.reduce(
                                                    (total, question) =>
                                                        total +
                                                        parseInt(
                                                            question.attributes
                                                                .question_mark ||
                                                                '0',
                                                        ),
                                                    0,
                                                )}
                                            </div>
                                            <div className="text-xs text-blue-800 font-medium">
                                                Total Marks
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                {assignmentData &&
                                    assignmentData.length > 0 && (
                                        <>
                                            <Switcher
                                                unCheckedContent={
                                                    <BiLockOpen className="text-lg" />
                                                }
                                                checkedContent={
                                                    <BiLock className="text-lg" />
                                                }
                                                disabled={
                                                    isPendingPublishAssignment
                                                }
                                                checked={isPublished}
                                                switcherClass={`${
                                                    isPublished
                                                        ? 'bg-green-500'
                                                        : 'bg-gray-500'
                                                }`}
                                                onChange={handlePublishToggle}
                                            />
                                            <TagComp
                                                value={
                                                    isPublished
                                                        ? 'Published'
                                                        : 'Unpublished'
                                                }
                                                state={
                                                    isPublished
                                                        ? 'Success'
                                                        : 'Error'
                                                }
                                            />
                                        </>
                                    )}
                                {(!assignmentData ||
                                    assignmentData.length === 0) && (
                                    <div className="text-sm text-gray-500">
                                        {selectedType &&
                                            toSentenceCase(selectedType)}{' '}
                                        • Week{' '}
                                        {selectedWeek?.replace('week ', '')}
                                    </div>
                                )}
                            </div>
                        </div>
                        {assignmentData
                            ?.sort(
                                (a, b) =>
                                    Number(a.attributes.question_number) -
                                    Number(b.attributes.question_number),
                            )
                            ?.map((question, index) => (
                                <ObjectiveQuestionCard
                                    key={question.id}
                                    question={question}
                                    showDeleteConfirm={showDeleteConfirm}
                                    setShowDeleteConfirm={setShowDeleteConfirm}
                                    isPendingDeleteAssignment={
                                        isPendingDeleteAssignment
                                    }
                                    isFirst={index === 0}
                                    isLast={index === assignmentData.length - 1}
                                    moveLoading={
                                        isPendingEditAssignment ||
                                        isPendingDeleteAssignment ||
                                        isPendingPublishAssignment
                                    }
                                    onEdit={handleEditQuestion}
                                    onDelete={handleDeleteQuestion}
                                    onMoveUp={handleMoveQuestionUp}
                                    onMoveDown={handleMoveQuestionDown}
                                />
                            ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="flex flex-col items-center justify-center h-full py-16">
                        <div className="text-center ">
                            <div className="mb-4">
                                <HiPlus className="w-16 h-16 text-gray-400 mx-auto" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-700">
                                {getHintText()}
                            </h3>
                            {selectedWeek &&
                                selectedSubject &&
                                selectedType && (
                                    <p className="text-gray-500 mt-2">
                                        {`Click "Add Question" to create your
                                        first question`}
                                    </p>
                                )}
                        </div>
                    </div>
                )}
            </div>

            {/* Question Creation Modal */}
            <Dialog
                isOpen={isModalOpen}
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                className="px-0"
                onClose={handleCloseModal}
            >
                <div className="w-full max-w-2xl">
                    <h5 className="mb-4 text-lg font-bold">
                        {getModalTitle()}
                    </h5>

                    {!isPreviewMode ? (
                        /* Form View */
                        <div className="space-y-[10px]">
                            {/* Question Input */}
                            <div className="mb-[0px]">
                                <ModalLabel>Question</ModalLabel>
                                <textarea
                                    className="w-full p-3 border border-gray-300 text-black rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={4}
                                    placeholder="Type the assignment question"
                                    value={questionData.question}
                                    onChange={(e) =>
                                        setQuestionData({
                                            ...questionData,
                                            question: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            {/* Options */}
                            <div className="mb-[0px]">
                                <ModalLabel>Options</ModalLabel>
                                <div className="space-y-3">
                                    {questionData.options.map(
                                        (option, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-3"
                                            >
                                                <Input
                                                    className="flex-1 h-[40px]"
                                                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                                                    value={option}
                                                    onChange={(e) =>
                                                        handleOptionChange(
                                                            index,
                                                            e.target.value,
                                                        )
                                                    }
                                                />
                                                <div className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        id={`option-${index}`}
                                                        name="correctAnswer"
                                                        value={String.fromCharCode(
                                                            65 + index,
                                                        )}
                                                        checked={
                                                            questionData.correctAnswer ===
                                                            String.fromCharCode(
                                                                65 + index,
                                                            )
                                                        }
                                                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                                        onChange={(e) =>
                                                            setQuestionData({
                                                                ...questionData,
                                                                correctAnswer:
                                                                    e.target
                                                                        .value,
                                                            })
                                                        }
                                                    />
                                                    <label
                                                        htmlFor={`option-${index}`}
                                                        className="ml-2 text-sm font-medium text-gray-700 cursor-pointer"
                                                    >
                                                        {String.fromCharCode(
                                                            65 + index,
                                                        )}
                                                        .{' '}
                                                        <span className="md:hidden">
                                                            Ans
                                                        </span>{' '}
                                                        <span className="hidden md:inline">
                                                            Answer
                                                        </span>
                                                    </label>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Mark Computation */}
                            <div className="mb-[0px] mt-[0px]">
                                <ModalLabel>Mark / Status</ModalLabel>
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <Input
                                            type="number"
                                            placeholder="Mark"
                                            value={questionData.mark}
                                            min="1"
                                            className="w-24 h-[40px]"
                                            disabled={
                                                !isEditMode &&
                                                assignmentData &&
                                                assignmentData.length > 0
                                            }
                                            onChange={(e) => {
                                                const value = e.target.value
                                                // Only allow numbers 1 and above
                                                if (
                                                    value === '' ||
                                                    (parseInt(value) >= 1 &&
                                                        !isNaN(parseInt(value)))
                                                ) {
                                                    setQuestionData({
                                                        ...questionData,
                                                        mark: value,
                                                    })
                                                }
                                            }}
                                        />
                                        <span className="text-sm text-gray-600">
                                            Mk(s)
                                        </span>
                                    </div>

                                    {/* Status Switcher */}
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-600">
                                            Status:
                                        </span>
                                        <Switcher
                                            checked={
                                                questionStatus === 'published'
                                            }
                                            disabled={!isEditMode}
                                            switcherClass={
                                                questionStatus === 'published'
                                                    ? 'bg-green-600'
                                                    : 'bg-red-600'
                                            }
                                            onChange={(checked) => {
                                                setQuestionStatus(
                                                    checked
                                                        ? 'published'
                                                        : 'unpublished',
                                                )
                                            }}
                                        />
                                    </div>
                                </div>
                                <p className="text-xs italic text-red-500 mt-1">
                                    NB: Mark will be the same for all questions
                                </p>
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end gap-3 pt-4 mt-[0px] border-t">
                                <Button
                                    variant="plain"
                                    onClick={handleCloseModal}
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    variant="solid"
                                    disabled={!isFormValid()}
                                    onClick={handlePreview}
                                >
                                    PREVIEW
                                </Button>
                            </div>
                        </div>
                    ) : (
                        /* Preview View */
                        <div className="space-y-6">
                            {/* Question Display */}
                            <div>
                                <ModalLabel>Questions</ModalLabel>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-800">
                                        {questionData.question}
                                    </p>
                                </div>
                            </div>

                            {/* Options Display */}
                            <div>
                                <ModalLabel>Options</ModalLabel>
                                <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
                                    {questionData.options.map(
                                        (option, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center gap-2"
                                            >
                                                <span className="font-medium text-gray-700">
                                                    {String.fromCharCode(
                                                        65 + index,
                                                    )}
                                                    .
                                                </span>
                                                <span className="text-gray-800">
                                                    {option}
                                                </span>
                                                {questionData.correctAnswer ===
                                                    String.fromCharCode(
                                                        65 + index,
                                                    ) && (
                                                    <span className="text-green-600 text-sm font-medium">
                                                        (Correct Answer)
                                                    </span>
                                                )}
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Mark Display */}
                            <div>
                                <ModalLabel>Mark</ModalLabel>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-800">
                                        {questionData.mark} mk(s)
                                    </p>
                                </div>
                            </div>

                            {/* Preview Actions */}
                            <div className="flex justify-end gap-3 pt-4 border-t">
                                <Button variant="plain" onClick={handleBack}>
                                    BACK
                                </Button>
                                {isEditMode ? (
                                    <Button
                                        variant="solid"
                                        loading={isPendingEditAssignment}
                                        onClick={handleSaveEditedQuestion}
                                    >
                                        UPDATE QUESTION
                                    </Button>
                                ) : (
                                    <Button
                                        variant="solid"
                                        loading={isPendingAddAssignment}
                                        onClick={handleAddObjectiveQuestion}
                                    >
                                        ADD QUESTION
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </Dialog>
        </>
    )
}

export default ObjectiveQuestions
