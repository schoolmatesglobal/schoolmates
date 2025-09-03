import { Card, Spinner } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import { FaFlagCheckered } from 'react-icons/fa6'
import { HiCheckCircle } from 'react-icons/hi'
import { selectedStudentAtom, studentObjectiveAnswersAtom } from './util/store'
import { useSubmissions } from './util/useSubmissions'
import { useEffect, useState } from 'react'

interface StudentObjectiveSubmissionsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
}

const StudentObjectiveSubmissions = ({
    selectedWeek,
    selectedSubject,
    selectedType,
}: StudentObjectiveSubmissionsProps) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const { user } = useDesignation()

    const {
        getAssignment: { data: assignments, isLoading: isLoadingAssignments },
        getSubmittedAssignment: {
            data: submittedAssignments,
            isLoading: isLoadingSubmitted,
            // refetch: refetchSubmittedAssignments,
        },

        currentPeriod,
    } = useSubmissions()

    const [objectiveAnswers, setObjectiveAnswers] = useAtom(
        studentObjectiveAnswersAtom,
    )
    const [selectedAnswers, setSelectedAnswers] = useState<
        Record<string, string>
    >({})
    const [isSubmitted, setIsSubmitted] = useState(false)

    // Prefill answers from submitted assignments and handle cleanup
    useEffect(() => {
        if (submittedAssignments && submittedAssignments.length > 0) {
            // Prefill selectedAnswers from submitted assignments
            const prefilledAnswers: Record<string, string> = {}
            const prefilledObjectiveAnswers = submittedAssignments.map(
                (submission) => ({
                    period: submission.period || currentPeriod?.period || '',
                    term: submission.term || currentPeriod?.term || '',
                    session: submission.session,
                    student_id: Number(submission.student_id),
                    subject_id: Number(submission.subject_id),
                    question: submission.question,
                    question_type: submission.question_type,
                    answer: submission.answer,
                    correct_answer: submission.correct_answer,
                    assignment_id: Number(submission.assignment_id),
                    submitted: submission.submitted,
                    question_number: Number(submission.question_number),
                    week: submission.week,
                }),
            )

            // Map submitted answers to selectedAnswers format using assignment_id
            submittedAssignments.forEach((submission) => {
                prefilledAnswers[submission.assignment_id] = submission.answer
            })

            setSelectedAnswers(prefilledAnswers)
            setObjectiveAnswers(prefilledObjectiveAnswers)
            setIsSubmitted(true)
        } else {
            // Clear state when no submissions found
            setSelectedAnswers({})
            setObjectiveAnswers([])
            setIsSubmitted(false)
        }
    }, [submittedAssignments, currentPeriod, selectedStudent?.id])

    // Clear objectiveAnswers when selection parameters change (only if no submissions and not loading)
    useEffect(() => {
        if (
            !isLoadingSubmitted &&
            (!submittedAssignments || submittedAssignments.length === 0)
        ) {
            setObjectiveAnswers([])
            setSelectedAnswers({})
            setIsSubmitted(false)
        }
    }, [
        selectedWeek,
        selectedSubject,
        selectedType,
        selectedStudent?.id,
        setObjectiveAnswers,
        isLoadingSubmitted,
        submittedAssignments,
    ])

    const handleAnswerChange = (questionId: string, answer: string) => {
        if (isSubmitted) return // Prevent changes if already submitted

        setSelectedAnswers((prev) => ({
            ...prev,
            [questionId]: answer,
        }))

        // Find the question to get its details
        const question = assignments?.find((q) => q.id === questionId)
        if (question) {
            const answerData = {
                period: currentPeriod?.period || '',
                term: currentPeriod?.term || '',
                session: question.session || '',
                student_id: Number(user?.id || ''),
                subject_id: Number(selectedSubject),
                question: question.question,
                question_type: selectedType,
                answer: answer,
                correct_answer: question.answer,
                assignment_id: Number(question.id),
                submitted: 'false',
                question_number: Number(question.question_number),
                week: selectedWeek,
            }

            // Update objectiveAnswers atom
            setObjectiveAnswers((prev) => {
                const existingIndex = prev.findIndex(
                    (item) => item.assignment_id === Number(questionId),
                )
                if (existingIndex >= 0) {
                    // Update existing answer
                    const updated = [...prev]
                    updated[existingIndex] = answerData
                    return updated
                } else {
                    // Add new answer
                    return [...prev, answerData]
                }
            })
        }
    }

    const isLoading = isLoadingAssignments || isLoadingSubmitted
    // const hasQuestions = assignments && assignments.length > 0
    // const allAnswered =
    //     hasQuestions && assignments.every((q) => selectedAnswers[q.id])

    if (isLoading) {
        return (
            <div className="flex-1 py-6">
                <div className="flex items-center justify-center h-64">
                    <Spinner size={40} />
                    <span className="ml-3 text-gray-600">
                        Loading questions...
                    </span>
                </div>
            </div>
        )
    }

    if (!selectedStudent) {
        return (
            <div className="flex-1 py-6">
                <div className="flex flex-col items-center justify-center h-64">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-700">
                            No Student Selected
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Please select a student to view submissions
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    if (!isSubmitted) {
        return (
            <div className="flex-1 py-6">
                <div className="flex flex-col items-center justify-center h-64">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-700">
                            No Submission
                        </h3>
                        <p className="text-gray-500 mt-2">
                            {`There's no submission for the selected parameters.`}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    // if (!hasSubmissions) {
    //     return (
    //         <div className="flex-1 py-6">
    //             <div className="flex flex-col items-center justify-center h-64">
    //                 <div className="text-center">
    //                     <h3 className="text-xl font-medium text-gray-700">
    //                         No Submissions Found
    //                     </h3>
    //                     <p className="text-gray-500 mt-2">
    //                         No submissions found for the selected parameters
    //                     </p>
    //                 </div>
    //             </div>
    //         </div>
    //     )
    // }

    console.log({
        assignments,
        selectedAnswers,
        objectiveAnswers,
        user,
        submittedAssignments,
        selectedStudent,
        selectedSubject,
    })

    return (
        <div className="flex-1 py-6">
            <div className="space-y-4">
                {/* Assignment Status */}
                {isSubmitted && (
                    <Card className="bg-green-50 border-green-200">
                        <div className="flex flex-col md:flex-row items-center p-0 md:gap-3 md:p-0">
                            <FaFlagCheckered className="text-green-600 text-2xl" />
                            <div>
                                <h4 className="font-semibold text-green-800 text-center md:text-start">
                                    {`${selectedStudent?.firstname}
                                    ${selectedStudent?.surname}`}
                                </h4>
                                <p className="text-green-600 text-sm text-center md:text-start">
                                    Objective Assignment Submitted
                                </p>
                            </div>
                        </div>
                    </Card>
                )}

                {/* Total Questions and Marks Display */}
                <div className="flex justify-between items-center gap-4 mb-6">
                    <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 md:gap-3">
                            {/* Total Questions */}
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-800">
                                    {assignments?.length || 0}
                                </div>
                                <div className="text-[12px]/[13px] md:text-[14px] text-blue-800 font-medium">
                                    Total Questions
                                </div>
                            </div>
                            {/* Divider */}
                            <div className="w-px h-8 bg-blue-200"></div>
                            {/* Total Marks */}
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-800">
                                    {assignments?.reduce(
                                        (total, question) =>
                                            total +
                                            parseInt(
                                                question.question_mark || '0',
                                            ),
                                        0,
                                    )}
                                </div>
                                <div className="text-[12px]/[13px] md:text-[14px] text-blue-800 font-medium">
                                    Total Marks
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Student Score Display */}
                    {isSubmitted && (
                        <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-800">
                                    {(() => {
                                        // Calculate student's score
                                        let studentScore = 0
                                        const totalMarks =
                                            assignments?.reduce(
                                                (total, question) =>
                                                    total +
                                                    parseInt(
                                                        question.question_mark ||
                                                            '0',
                                                    ),
                                                0,
                                            ) || 0

                                        // Count correct answers
                                        assignments?.forEach((question) => {
                                            const studentAnswer =
                                                selectedAnswers[question.id]
                                            if (
                                                studentAnswer ===
                                                question.answer
                                            ) {
                                                studentScore += parseInt(
                                                    question.question_mark ||
                                                        '0',
                                                )
                                            }
                                        })

                                        return `${studentScore}/${totalMarks}`
                                    })()}
                                </div>
                                <div className="text-[12px]/[13px] md:text-[14px] text-blue-800 font-medium">
                                    Student Score
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Questions */}
                {assignments?.map((question, i) => {
                    const options = [
                        question.option1,
                        question.option2,
                        question.option3,
                        question.option4,
                    ]

                    const selectedAnswer = selectedAnswers[question.id]
                    const correctAnswer = question.answer

                    return (
                        <Card
                            key={question.id}
                            className="shadow-sm hover:shadow-md transition-shadow duration-200"
                        >
                            <div className="space-y-4">
                                {/* Question */}
                                <div>
                                    <h4 className="font-medium text-lg text-gray-900 mb-4">
                                        {/* {question.question_number}.{' '} */}
                                        {i + 1}. {question.question}
                                    </h4>
                                    <div className="text-sm text-blue-700 font-medium mb-4">
                                        {question.question_mark} mark(s)
                                    </div>
                                </div>

                                {/* Options */}
                                <div className="space-y-3">
                                    {options.map((option, optionIndex) => {
                                        const optionLetter =
                                            String.fromCharCode(
                                                65 + optionIndex,
                                            )
                                        const isSelected =
                                            selectedAnswer === option
                                        const isCorrect =
                                            isSubmitted &&
                                            option === correctAnswer
                                        const isWrong =
                                            isSubmitted &&
                                            isSelected &&
                                            option !== correctAnswer

                                        return (
                                            <label
                                                key={optionIndex}
                                                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors duration-200 ${
                                                    isSubmitted
                                                        ? isCorrect
                                                            ? 'bg-green-50 border-green-200'
                                                            : isWrong
                                                              ? 'bg-red-50 border-red-200'
                                                              : 'bg-gray-50 border-gray-200'
                                                        : isSelected
                                                          ? 'bg-blue-50 border-blue-200'
                                                          : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`question-${question.id}`}
                                                    value={option}
                                                    checked={isSelected}
                                                    disabled={isSubmitted}
                                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                                    onChange={() =>
                                                        handleAnswerChange(
                                                            question.id,
                                                            option,
                                                        )
                                                    }
                                                />
                                                <span
                                                    className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                                                        isSubmitted
                                                            ? isCorrect
                                                                ? 'bg-green-100 text-green-800'
                                                                : isWrong
                                                                  ? 'bg-red-100 text-red-800'
                                                                  : 'bg-gray-100 text-gray-600'
                                                            : isSelected
                                                              ? 'bg-blue-100 text-blue-800'
                                                              : 'bg-white border border-gray-300 text-gray-600'
                                                    }`}
                                                >
                                                    {optionLetter}
                                                </span>
                                                <span
                                                    className={`flex-1 ${
                                                        isSubmitted
                                                            ? isCorrect
                                                                ? 'text-green-800'
                                                                : isWrong
                                                                  ? 'text-red-800'
                                                                  : 'text-gray-700'
                                                            : 'text-gray-700'
                                                    }`}
                                                >
                                                    {option}
                                                </span>
                                                {isSubmitted && isCorrect && (
                                                    <HiCheckCircle className="text-green-600 text-lg" />
                                                )}
                                                {isSubmitted &&
                                                    !isCorrect &&
                                                    isSelected && (
                                                        <HiCheckCircle className="text-gray-600 text-lg" />
                                                    )}
                                            </label>
                                        )
                                    })}
                                </div>
                            </div>
                        </Card>
                    )
                })}

                {/* Submit Button */}
                {/* {!isSubmitted && (
                    <div className="flex justify-center pt-6">
                        <Button
                            variant="solid"
                            size="lg"
                            disabled={
                                !allAnswered || isPendingObjectiveAssignment
                            }
                            loading={isPendingObjectiveAssignment}
                            className="px-8 py-3"
                            onClick={handleSubmit}
                        >
                            {isPendingObjectiveAssignment
                                ? 'Submitting...'
                                : 'Submit Assignment'}
                        </Button>
                    </div>
                )} */}
            </div>
        </div>
    )
}

export default StudentObjectiveSubmissions
