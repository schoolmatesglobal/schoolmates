import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Input, Spinner, Switcher } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { HiPlus } from 'react-icons/hi'
import { useHome } from '../../../../Home/util/useHome'
import {
    editingTheoryQuestionIdAtom,
    isTheoryEditModeAtom,
    isTheoryModalOpenAtom,
    isTheoryPreviewModeAtom,
} from '../util/store'
import { useCreate } from '../util/useCreate'
import ModalLabel from './ModalLabel'
import TheoryQuestionCard from './TheoryQuestionCard'

interface TheoryQuestionsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
    weekOptions: { value: string; label: string }[]
    triggerAdd?: boolean
    onTriggerReset?: () => void
}

// Theory question data atom
const theoryQuestionDataAtom = {
    question: '',
    answer: '',
    mark: '',
    image: '',
}

const TheoryQuestions = ({
    selectedWeek,
    selectedSubject,
    selectedType,
    weekOptions,
    triggerAdd,
    onTriggerReset,
}: TheoryQuestionsProps) => {
    const [isModalOpen, setIsModalOpen] = useAtom(isTheoryModalOpenAtom)
    const [isPreviewMode, setIsPreviewMode] = useAtom(isTheoryPreviewModeAtom)
    const [isEditMode, setIsEditMode] = useAtom(isTheoryEditModeAtom)
    const [editingQuestionId, setEditingQuestionId] = useAtom(
        editingTheoryQuestionIdAtom,
    )
    const [questionData, setQuestionData] = useState(theoryQuestionDataAtom)

    const [questionStatus, setQuestionStatus] = useState('unpublished')
    const [imagePreview, setImagePreview] = useState<string>('')
    const [isPublished, setIsPublished] = useState(false)

    const {
        addTheoryAssignment: {
            mutate: addTheoryAssignment,
            isPending: isPendingAddAssignment,
        },
        getAssignment: {
            data: assignmentData,
            isLoading: isLoadingAssignment,
            refetch: refetchAssignment,
        },
        editTheoryAssignment: {
            mutate: editTheoryAssignment,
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
    }, [assignmentData?.length])

    const allLoading = isLoadingAssignment || isPendingAddAssignment

    // Convert file to base64
    // const convertToBase64 = (file: File): Promise<string> => {
    //     return new Promise((resolve, reject) => {
    //         const reader = new FileReader()
    //         reader.readAsDataURL(file)
    //         reader.onload = () => resolve(reader.result as string)
    //         reader.onerror = (error) => reject(error)
    //     })
    // }

    // Handle image upload
    // const handleImageUpload = async (
    //     event: React.ChangeEvent<HTMLInputElement>,
    // ) => {
    //     const file = event.target.files?.[0]
    //     if (file) {
    //         try {
    //             const base64String = await convertToBase64(file)
    //             setQuestionData({
    //                 ...questionData,
    //                 image: base64String,
    //             })
    //             setImagePreview(base64String)
    //         } catch (error) {
    //             toastUtil('Error', 'Failed to upload image', 'danger')
    //             console.log({
    //                 error,
    //             })
    //         }
    //     }
    // }

    const handleAddQuestion = () => {
        // Get existing mark from first question if any questions exist
        const existingMark =
            assignmentData && assignmentData.length > 0
                ? assignmentData[0].attributes.question_mark.toString()
                : questionData.mark

        // Reset question data with prefilled mark
        setQuestionData({
            question: '',
            answer: '',
            mark: existingMark,
            image: '',
        })
        setImagePreview('')

        // Reset question status to unpublished for new questions
        setQuestionStatus('unpublished')

        setIsModalOpen(true)
        setIsPreviewMode(false)
        setIsEditMode(false)
    }

    // Watch for triggerAdd changes from parent
    useEffect(() => {
        if (triggerAdd === true) {
            handleAddQuestion()
            // Reset the trigger after handling
            onTriggerReset?.()
        }
    }, [triggerAdd])

    // Handle edit question
    const handleEditQuestion = (questionId: string) => {
        const questionToEdit = assignmentData?.find((q) => q.id === questionId)
        if (questionToEdit) {
            setQuestionData({
                question: questionToEdit.attributes.question,
                answer: questionToEdit.attributes.answer,
                mark: questionToEdit.attributes.question_mark.toString(),
                image: '',
                // image: questionToEdit?.attributes?.image || '',
            })
            setImagePreview('')
            // setImagePreview(questionToEdit?.attributes?.image || '')
            setQuestionStatus(questionToEdit.attributes.status)
            setEditingQuestionId(questionId)
            setIsEditMode(true)
            setIsModalOpen(true)
            setIsPreviewMode(false)
        }
    }

    // Handle delete question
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
                            // image: '',
                            status: q.attributes.status,
                        }
                    }
                    return {
                        id: q.id,
                        question: q.attributes.question,
                        answer: q.attributes.answer,
                        question_number: Number(q.attributes.question_number),
                        question_mark: q.attributes.question_mark,
                        // image: '',
                        status: q.attributes.status,
                    }
                })

                // If there are questions to renumber, update them
                if (
                    updatedQuestions.some(
                        // (q) =>
                        //     Number(q.question_number) >
                        //     Number(deletedQuestionNumber),
                        (q) =>
                            q.question_number !==
                            Number(
                                assignmentData?.find((orig) => orig.id === q.id)
                                    ?.attributes.question_number,
                            ),
                    )
                ) {
                    editTheoryAssignment(updatedQuestions, {
                        onSuccess: () => {
                            refetchAssignment()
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

    // Handle move question up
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
            status: question.attributes.status,
        }))

        console.log(
            'TheoryQuestions handleMoveQuestionUp - updatedQuestions:',
            updatedQuestions,
        )

        // Submit the reordered questions
        editTheoryAssignment(updatedQuestions, {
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

    // console.log({ questionId })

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
            status: question.attributes.status,
        }))

        console.log(
            'TheoryQuestions handleMoveQuestionDown - updatedQuestions:',
            updatedQuestions,
        )

        // Submit the reordered questions
        editTheoryAssignment(updatedQuestions, {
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

    // Handle form submission
    const handleSubmitQuestion = () => {
        if (isEditMode) {
            // Edit existing question
            editTheoryAssignment(
                [
                    {
                        id: editingQuestionId,
                        question: questionData.question,
                        answer: questionData.answer,
                        question_number:
                            assignmentData?.find(
                                (q) => q.id === editingQuestionId,
                            )?.attributes.question_number || 1,
                        question_mark: Number(questionData.mark),
                        status: questionStatus,
                    },
                ],
                {
                    onSuccess: () => {
                        refetchAssignment()
                        toastUtil(
                            'Success',
                            'Question updated successfully',
                            'success',
                        )
                        setIsModalOpen(false)
                        setIsPreviewMode(false)
                        setIsEditMode(false)
                        setQuestionData(theoryQuestionDataAtom)
                        setImagePreview('')
                        setEditingQuestionId('')
                    },
                    //eslint-disable-next-line
                    onError: (error: any) => {
                        toastUtil(
                            'Error',
                            error?.response?.data?.message ||
                                'Failed to update question',
                            'danger',
                        )
                    },
                },
            )
        } else {
            // Add new question
            const questionNumber = (assignmentData?.length || 0) + 1
            const totalQuestions = questionNumber
            const theoryTotalMark = Number(questionData.mark) * totalQuestions

            const payload = [
                {
                    term: currentAcademicPeriod?.term,
                    period: currentAcademicPeriod?.period,
                    session: currentAcademicPeriod?.session,
                    week: selectedWeek,
                    question_type: selectedType,
                    question: questionData.question,
                    answer: questionData.answer,
                    // subject_id: Number(1),
                    subject_id: Number(selectedSubject),
                    image: '',
                    // image: questionData.image,
                    total_question: Number(totalQuestions),
                    total_mark: Number(theoryTotalMark),
                    question_mark: Number(questionData.mark),
                    question_number: Number(questionNumber),
                },
            ]

            addTheoryAssignment(payload, {
                onSuccess: () => {
                    refetchAssignment()
                    toastUtil(
                        'Success',
                        'Question added successfully',
                        'success',
                    )
                    setIsModalOpen(false)
                    setIsPreviewMode(false)
                    setQuestionData(theoryQuestionDataAtom)
                    setImagePreview('')
                },
                //eslint-disable-next-line
                onError: (error: any) => {
                    toastUtil(
                        'Error',
                        error?.response?.data?.message ||
                            'Failed to add question',
                        'danger',
                    )
                },
            })
        }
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
        return 'Create Theory Assignment'
    }

    console.log({
        editingQuestionId,
        assignmentData,
    })

    return (
        <>
            {/* Theory Questions Content */}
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
                                        {/* Questions */}
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-800">
                                                {assignmentData.length}
                                            </div>
                                            <div className="text-xs text-blue-800 font-medium">
                                                Questions
                                            </div>
                                        </div>
                                        {/* divider */}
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
                                <TheoryQuestionCard
                                    key={question.id}
                                    question={question}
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
                                    onEdit={() =>
                                        handleEditQuestion(question.id)
                                    }
                                    onDelete={() =>
                                        handleDeleteQuestion(question.id)
                                    }
                                    onMoveUp={() =>
                                        handleMoveQuestionUp(question.id)
                                    }
                                    onMoveDown={() =>
                                        handleMoveQuestionDown(question.id)
                                    }
                                />
                            ))}
                    </div>
                ) : (
                    /* Empty State - No questions created yet */
                    <div className="flex flex-col items-center justify-center h-full py-16">
                        <div className="text-center">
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
                                        {` Click "Add Question" to create your
                                        first question`}
                                    </p>
                                )}
                        </div>
                    </div>
                )}
            </div>

            {/* Theory Question Modal */}
            <Dialog
                isOpen={isModalOpen}
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                className="px-0"
                onClose={() => {
                    setIsModalOpen(false)
                    setIsPreviewMode(false)
                    setIsEditMode(false)
                    setQuestionData(theoryQuestionDataAtom)
                    setImagePreview('')
                    setEditingQuestionId('')
                }}
            >
                <div className="w-full max-w-2xl">
                    <h5 className="mb-4 text-lg font-bold">
                        {getModalTitle()}
                    </h5>

                    {!isPreviewMode ? (
                        <div className="space-y-[10px]">
                            {/* Question Input */}
                            <div className="mb-[0px]">
                                <ModalLabel>Question</ModalLabel>

                                <textarea
                                    className="w-full p-3 text-black border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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

                            {/* Answer Input */}
                            <div className="mb-[0px]">
                                <ModalLabel>Answer</ModalLabel>
                                <textarea
                                    className="w-full p-3 border text-black border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={4}
                                    placeholder="Type the answer to the question"
                                    value={questionData.answer}
                                    onChange={(e) =>
                                        setQuestionData({
                                            ...questionData,
                                            answer: e.target.value,
                                        })
                                    }
                                />
                            </div>

                            {/* Image Upload */}
                            {/* <div className="mb-[0px]">
                                <ModalLabel>Image (Optional)</ModalLabel>
                                <div className="flex items-center space-x-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        id="image-upload"
                                        onChange={handleImageUpload}
                                    />
                                    <label
                                        htmlFor="image-upload"
                                        className="flex items-center px-3 py-2 border border-gray-300 rounded-md cursor-pointer hover:bg-gray-50"
                                    >
                                        <HiUpload className="w-4 h-4 mr-2" />
                                        Upload Image
                                    </label>
                                    {imagePreview && (
                                        <button
                                            type="button"
                                            className="text-red-500 hover:text-red-700"
                                            onClick={() => {
                                                setQuestionData({
                                                    ...questionData,
                                                    image: '',
                                                })
                                                setImagePreview('')
                                            }}
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                                {imagePreview && (
                                    <div className="mt-2">
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="max-w-full h-32 object-contain border border-gray-200 rounded"
                                        />
                                    </div>
                                )}
                            </div> */}

                            {/* Mark / Status */}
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
                                            onChange={(e) =>
                                                setQuestionData({
                                                    ...questionData,
                                                    mark: e.target.value,
                                                })
                                            }
                                        />
                                        <span className="text-sm text-gray-500">
                                            Mk(s)
                                        </span>
                                    </div>
                                    {isEditMode && (
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-gray-600">
                                                Status:
                                            </span>
                                            <Switcher
                                                checked={
                                                    questionStatus ===
                                                    'published'
                                                }
                                                disabled={!isEditMode}
                                                switcherClass={
                                                    questionStatus ===
                                                    'published'
                                                        ? 'bg-green-600'
                                                        : 'bg-red-600'
                                                }
                                                onChange={(checked) =>
                                                    setQuestionStatus(
                                                        checked
                                                            ? 'published'
                                                            : 'unpublished',
                                                    )
                                                }
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Form Actions */}
                            <div className="flex justify-end gap-3 pt-4 mt-[0px] border-t">
                                <Button
                                    variant="plain"
                                    onClick={() => {
                                        setIsModalOpen(false)
                                        setIsPreviewMode(false)
                                        setIsEditMode(false)
                                        setQuestionData(theoryQuestionDataAtom)
                                        setImagePreview('')
                                        setEditingQuestionId('')
                                    }}
                                >
                                    CANCEL
                                </Button>
                                <Button
                                    variant="solid"
                                    disabled={
                                        !questionData.question.trim() ||
                                        !questionData.answer.trim() ||
                                        !questionData.mark.trim()
                                    }
                                    onClick={() => setIsPreviewMode(true)}
                                >
                                    PREVIEW
                                </Button>
                            </div>
                        </div>
                    ) : (
                        /* Preview View */
                        <div className="space-y-4">
                            <div>
                                <ModalLabel>Question</ModalLabel>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-800">
                                        {questionData.question}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <ModalLabel>Answer</ModalLabel>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <p className="text-gray-700">
                                        {questionData.answer}
                                    </p>
                                </div>
                            </div>

                            {imagePreview && (
                                <div>
                                    <ModalLabel>Image</ModalLabel>
                                    <img
                                        src={imagePreview}
                                        alt="Question Image"
                                        className="max-w-full h-48 object-contain border border-gray-200 rounded"
                                    />
                                </div>
                            )}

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
                                <Button
                                    variant="plain"
                                    onClick={() => setIsPreviewMode(false)}
                                >
                                    BACK
                                </Button>
                                {isEditMode ? (
                                    <Button
                                        variant="solid"
                                        loading={isPendingEditAssignment}
                                        onClick={handleSubmitQuestion}
                                    >
                                        UPDATE QUESTION
                                    </Button>
                                ) : (
                                    <Button
                                        variant="solid"
                                        loading={isPendingAddAssignment}
                                        onClick={handleSubmitQuestion}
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

export default TheoryQuestions
