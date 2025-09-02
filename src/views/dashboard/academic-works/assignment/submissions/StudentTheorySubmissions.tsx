import { Card, Spinner } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
import { FaFlagCheckered } from 'react-icons/fa6'
import { selectedStudentAtom, studentTheoryAnswersAtom } from './util/store'
import { useSubmissions } from './util/useSubmissions'

interface StudentTheorySubmissionsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
}

const StudentTheorySubmissions = ({
    selectedWeek,
    selectedSubject,
    selectedType,
}: StudentTheorySubmissionsProps) => {
    const { user } = useDesignation()

    const selectedStudent = useAtomValue(selectedStudentAtom)

    // const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getAssignment: { data: assignments, isLoading: isLoadingAssignments },
        getSubmittedAssignment: {
            data: submittedAssignments,
            isLoading: isLoadingSubmitted,
            // refetch: refetchSubmittedAssignments,
        },
        // submitTheoryAssignment: {
        //     mutate: submitTheoryAssignment,
        //     isPending: isPendingTheoryAssignment,
        // },
        currentPeriod,
    } = useSubmissions()

    const [theoryAnswers, setTheoryAnswers] = useAtom(studentTheoryAnswersAtom)
    const [textAnswers, setTextAnswers] = useState<Record<string, string>>({})
    const [isSubmitted, setIsSubmitted] = useState(false)

    // Prefill answers from submitted assignments
    useEffect(() => {
        if (submittedAssignments && submittedAssignments.length > 0) {
            const prefilledText: Record<string, string> = {}
            const prefilledTheory: typeof theoryAnswers = []

            submittedAssignments.forEach((submission) => {
                prefilledText[submission.assignment_id.toString()] =
                    submission.answer
                prefilledTheory.push({
                    period: submission.period,
                    term: submission.term,
                    session: submission.session,
                    student_id: submission.student_id,
                    subject_id: submission.subject_id,
                    question: submission.question,
                    question_type: submission.question_type,
                    answer: submission.answer,
                    correct_answer: submission.correct_answer,
                    assignment_id: submission.assignment_id,
                    submitted: submission.submitted,
                    question_number: submission.question_number,
                    week: submission.week,
                })
            })
            setTextAnswers(prefilledText)
            setTheoryAnswers(prefilledTheory)
            setIsSubmitted(true)
        } else if (!isSubmitted) {
            setTheoryAnswers([])
            setTextAnswers({})
            setIsSubmitted(false)
        }
    }, [submittedAssignments, setTheoryAnswers, isSubmitted])

    // Update theory answers when text answers change
    useEffect(() => {
        if (assignments && assignments.length > 0) {
            const updatedAnswers = assignments.map((assignment) => ({
                period: currentPeriod?.period || '',
                term: currentPeriod?.term || '',
                session: currentPeriod?.session || '',
                student_id: user?.id || '',
                subject_id: assignment?.subject_id,
                question: assignment?.question,
                question_type: 'theory',
                answer: textAnswers[assignment.id] || '',
                correct_answer: assignment?.answer,
                assignment_id: assignment.id,
                submitted: 'false',
                question_number: assignment?.question_number,
                week: selectedWeek,
            }))
            setTheoryAnswers(updatedAnswers)
        }
    }, [
        assignments,
        textAnswers,
        currentPeriod,
        user,
        selectedWeek,
        setTheoryAnswers,
    ])

    // Clear objectiveAnswers when selection parameters change (only if not submitted)
    useEffect(() => {
        if (!isSubmitted) {
            setTheoryAnswers([])
            // setSelectedAnswers({})
        }
    }, [selectedWeek, selectedSubject, selectedType, isSubmitted])

    const handleAnswerChange = (assignmentId: string, answer: string) => {
        setTextAnswers((prev) => ({
            ...prev,
            [assignmentId]: answer,
        }))
    }

    // const handleSubmit = () => {
    //     if (!assignments || assignments.length === 0) {
    //         toastUtil('Error', 'No questions available to submit', 'danger')
    //         return
    //     }

    //     const unansweredQuestions = assignments.filter(
    //         (question) =>
    //             !textAnswers[question.id] ||
    //             textAnswers[question.id].trim() === '',
    //     )

    //     if (unansweredQuestions.length > 0) {
    //         toastUtil(
    //             'Incomplete',
    //             `Please answer all questions. ${unansweredQuestions.length} question(s) remaining.`,
    //             'warning',
    //         )
    //         return
    //     }

    //     // Prepare submission payload using theoryAnswers
    //     const submissionPayload = theoryAnswers.map((answer) => ({
    //         ...answer,
    //         submitted: 'true',
    //     }))

    //     submitTheoryAssignment(submissionPayload, {
    //         onSuccess: () => {
    //             refetchSubmittedAssignments()
    //             toastUtil(
    //                 'Success',
    //                 'Assignment submitted successfully!',
    //                 'success',
    //             )
    //             setIsSubmitted(true)
    //         },
    //         //eslint-disable-next-line
    //         onError: (error: any) => {
    //             const errorMessage =
    //                 error?.response?.data?.message ||
    //                 error?.message ||
    //                 'Failed to submit assignment'
    //             toastUtil('Error', errorMessage, 'danger')
    //         },
    //     })
    // }

    const isLoading = isLoadingAssignments || isLoadingSubmitted
    const hasQuestions = assignments && assignments.length > 0
    const allAnswered =
        hasQuestions &&
        assignments.every(
            (q) => textAnswers[q.id] && textAnswers[q.id].trim() !== '',
        )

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

    if (!hasQuestions) {
        return (
            <div className="flex-1 py-6">
                <div className="flex flex-col items-center justify-center h-64">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-700">
                            No Questions Available
                        </h3>
                        <p className="text-gray-500 mt-2">
                            No published questions found for the selected
                            parameters
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex-1 py-6">
            <div className="space-y-4">
                {/* Assignment Status */}
                {isSubmitted && (
                    <Card className="bg-green-50 border-green-200">
                        <div className="flex flex-col md:flex-row items-center p md:gap-3 md:p-4">
                            <FaFlagCheckered className="text-green-600 text-2xl" />
                            {/* <HiCheckCircle className="text-green-600 text-xl" /> */}
                            <div>
                                <h4 className="font-semibold text-green-800 text-center md:text-start">
                                    Assignment Submitted
                                </h4>
                                <p className="text-green-600 text-sm text-center md:text-start">
                                    {` ${selectedStudent?.firstname}{' '}
                                    ${selectedStudent?.surname}'s Submission`}
                                </p>
                            </div>
                        </div>
                    </Card>
                )}

                {/* Total Questions and Marks Display */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-3">
                            {/* Total Questions */}
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-800">
                                    {assignments.length}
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
                                    {assignments.reduce(
                                        (total, assignment) =>
                                            total +
                                            parseInt(
                                                assignment?.question_mark ||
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

                {/* Questions */}
                {assignments?.map((assignment, index) => (
                    <Card
                        key={assignment.id}
                        className="shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                        <div className="space-y-4">
                            {/* Question */}
                            <div>
                                <h4 className="font-medium text-lg text-gray-900 mb-4">
                                    {index + 1}. {assignment?.question}
                                </h4>
                                <div className="text-sm text-blue-700 font-medium mb-4">
                                    {assignment?.question_mark} mark(s)
                                </div>
                            </div>

                            {/* Answer Input */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-gray-700">
                                    Answer:
                                </label>
                                <textarea
                                    value={textAnswers[assignment.id] || ''}
                                    placeholder="Type your answer here..."
                                    rows={4}
                                    className="w-full border rounded-[10px] p-[10px]"
                                    disabled={isSubmitted}
                                    onChange={(e) =>
                                        handleAnswerChange(
                                            assignment.id,
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </Card>
                ))}

                {/* Submit Button */}
                {/* {!isSubmitted && (
                    <div className="flex justify-center pt-6">
                        <Button
                            variant="solid"
                            size="lg"
                            disabled={!allAnswered || isPendingTheoryAssignment}
                            loading={isPendingTheoryAssignment}
                            className="px-8 py-3"
                            // onClick={handleSubmit}
                        >
                            {isPendingTheoryAssignment
                                ? 'Submitting...'
                                : 'Submit Assignment'}
                        </Button>
                    </div>
                )} */}
            </div>
        </div>
    )
}

export default StudentTheorySubmissions
