import { Card, Spinner } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
// import { FaFlagCheckered } from 'react-icons/fa6'
import { toastUtil } from '@/utils/toastUtil'
import { useEffect, useState } from 'react'
import { HiCheckCircle } from 'react-icons/hi'
import { selectedStudentAtom, studentObjectiveAnswersAtom } from './util/store'
import { useResults } from './util/useResults'

interface StudentObjectiveResultsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
}

const StudentObjectiveResults = ({
    selectedWeek,
    selectedSubject,
    selectedType,
}: StudentObjectiveResultsProps) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const { user, isStudent } = useDesignation()

    const selectedStudentAll = isStudent ? user : selectedStudent

    const {
        getAssignment: { data: assignments, isLoading: isLoadingAssignments },
        getSubmittedAssignment: {
            data: submittedAssignments,
            isLoading: isLoadingSubmitted,
        },
        submitAssignmentResult: {
            mutate: submitAssignmentResult,
            // isPending: isSubmitting,
        },
        currentPeriod,
    } = useResults()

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
    }, [submittedAssignments, currentPeriod, selectedStudentAll?.id])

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
        selectedStudentAll?.id,
        setObjectiveAnswers,
        isLoadingSubmitted,
        submittedAssignments,
    ])

    const isLoading = isLoadingAssignments || isLoadingSubmitted

    if (isLoading) {
        return (
            <div className="flex-1 py-6">
                <div className="flex items-center justify-center h-64">
                    <Spinner size={40} />
                    <span className="ml-3 text-gray-600">
                        Loading results...
                    </span>
                </div>
            </div>
        )
    }

    if (!selectedStudentAll) {
        return (
            <div className="flex-1 py-6">
                <div className="flex flex-col items-center justify-center h-64">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-700">
                            No Student Selected
                        </h3>
                        <p className="text-gray-500 mt-2">
                            Please select a student to view results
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
                            No Result Available
                        </h3>
                        <p className="text-gray-500 mt-2">
                            No results found for the selected parameters
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    const handleSubmitResult = () => {
        // Calculate student's score
        let studentScore = 0
        const totalMarks =
            assignments?.reduce(
                (total, question) =>
                    total + parseInt(question.question_mark || '0'),
                0,
            ) || 0

        // Count correct answers
        assignments?.forEach((question) => {
            const studentAnswer = selectedAnswers[question.id]
            if (studentAnswer === question.answer) {
                studentScore += parseInt(question.question_mark || '0')
            }
        })

        const percentage =
            totalMarks > 0 ? Math.round((studentScore / totalMarks) * 100) : 0

        const payload = [
            {
                period: currentPeriod?.period,
                term: currentPeriod?.term,
                session: currentPeriod?.session,
                student_id: selectedStudentAll?.id?.toString() || '',
                subject_id: assignments?.[0]?.subject_id?.toString() || '',
                question_type: 'objective' as const,
                assignment_id: assignments?.[0]?.id?.toString() || '',
                mark: percentage,
                total_mark: studentScore,
                score: percentage,
                week: selectedWeek,
            },
        ]

        submitAssignmentResult(payload, {
            onSuccess: () => {
                toastUtil(
                    'Success',
                    'Result submitted successfully!',
                    'success',
                )
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    'Failed to submit result'
                toastUtil('Error', errorMessage, 'danger')
            },
        })
    }

    console.log({
        user,
        objectiveAnswers,
        assignments,
        handleSubmitResult,
    })

    return (
        <div className="flex-1 py-6">
            <div className="space-y-4">
                {/* Total Questions and Marks Display */}
                <div className="flex justify-center items-center gap-4 mb-6">
                    <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-2 md:gap-3">
                            {/* Student Score */}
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
                            {/* Divider */}
                            <div className="w-px h-8 bg-blue-200"></div>
                            {/* Percentage Score */}
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-800">
                                    {(() => {
                                        // Calculate percentage score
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

                                        const percentage =
                                            totalMarks > 0
                                                ? Math.round(
                                                      (studentScore /
                                                          totalMarks) *
                                                          100,
                                                  )
                                                : 0
                                        return `${percentage}%`
                                    })()}
                                </div>
                                <div className="text-[12px]/[13px] md:text-[14px] text-blue-800 font-medium">
                                    Percentage
                                </div>
                            </div>
                        </div>
                    </div>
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
                                            <div
                                                key={optionIndex}
                                                className={`flex items-center gap-3 p-3 rounded-lg border ${
                                                    isSubmitted
                                                        ? isCorrect
                                                            ? 'bg-green-50 border-green-200'
                                                            : isWrong
                                                              ? 'bg-red-50 border-red-200'
                                                              : 'bg-gray-50 border-gray-200'
                                                        : isSelected
                                                          ? 'bg-blue-50 border-blue-200'
                                                          : 'bg-gray-50 border-gray-200'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`question-${question.id}`}
                                                    value={option}
                                                    checked={isSelected}
                                                    disabled={true}
                                                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                                                    readOnly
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
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </Card>
                    )
                })}

                {/* Submit Result Button */}
                {/* <div className="flex justify-center pt-6">
                    <Button
                        variant="solid"
                        size="lg"
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        className="px-8 py-3"
                        onClick={handleSubmitResult}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Result'}
                    </Button>
                </div> */}
            </div>
        </div>
    )
}

export default StudentObjectiveResults
