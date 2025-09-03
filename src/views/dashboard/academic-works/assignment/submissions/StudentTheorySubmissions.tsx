import { Button, Card, Spinner } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
import { FaFlagCheckered } from 'react-icons/fa6'
import {
    selectedStudentAtom,
    studentTheoryAnswersAtom,
    teacherMarksAtom,
} from './util/store'
import { useSubmissions } from './util/useSubmissions'
import { toastUtil } from '@/utils/toastUtil'
import { useQueryClient } from '@tanstack/react-query'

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
    const queryClient = useQueryClient()

    const selectedStudent = useAtomValue(selectedStudentAtom)

    // const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getAssignment: { data: assignments, isLoading: isLoadingAssignments },
        getSubmittedAssignment: {
            data: submittedAssignments,
            isLoading: isLoadingSubmitted,
            // refetch: refetchSubmittedAssignments,
        },
        getMarkedAssignmentByStudentId: {
            data: markedAssignments,
            isLoading: isLoadingMarked,
            refetch: refetchMarkedAssignments,
        },
        submitMarkedTheoryAssignment: {
            mutate: submitMarkedTheoryAssignment,
            isPending: isPendingMarkedTheoryAssignment,
        },
        editMarkedTheoryAssignment: {
            mutate: editMarkedTheoryAssignment,
            isPending: isPendingEditMarkedTheoryAssignment,
        },

        currentPeriod,
    } = useSubmissions()

    const [theoryAnswers, setTheoryAnswers] = useAtom(studentTheoryAnswersAtom)
    const [teacherMarks, setTeacherMarks] = useAtom(teacherMarksAtom)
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
            // } else if (!isSubmitted) {
        } else {
            setTheoryAnswers([])
            setTextAnswers({})
            setIsSubmitted(false)
        }
    }, [submittedAssignments, isSubmitted, selectedStudent?.id])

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

    // Clear teacher marks when student changes
    useEffect(() => {
        setTeacherMarks({})
    }, [selectedStudent?.id])

    // Prefill teacher marks from marked assignments
    useEffect(() => {
        if (markedAssignments && markedAssignments.length > 0) {
            const prefilledMarks: Record<string, string> = {}
            markedAssignments.forEach((markedAssignment) => {
                prefilledMarks[markedAssignment.assignment_id.toString()] =
                    markedAssignment.teacher_mark?.toString() || ''
            })
            setTeacherMarks(prefilledMarks)
        } else {
            setTeacherMarks({})
        }
    }, [markedAssignments, selectedStudent?.id])

    // const handleAnswerChange = (assignmentId: string, answer: string) => {
    //     setTextAnswers((prev) => ({
    //         ...prev,
    //         [assignmentId]: answer,
    //     }))
    // }

    const handleTeacherMarkChange = (
        assignmentId: string,
        mark: string,
        maxMark: string,
    ) => {
        // Validate that the entered mark doesn't exceed the maximum mark
        const numericMark = parseFloat(mark)
        const numericMaxMark = parseFloat(maxMark)

        if (
            mark === '' ||
            (numericMark >= 0 && numericMark <= numericMaxMark)
        ) {
            setTeacherMarks((prev) => ({
                ...prev,
                [assignmentId]: mark,
            }))
        }
    }

    const handleMarkAssignment = () => {
        if (!assignments || assignments.length === 0) {
            toastUtil('Error', 'No questions available to mark', 'danger')
            return
        }

        // Prepare submission payload using theoryAnswers and teacher marks
        const submissionPayload = assignments.map((assignment) => {
            const markedAssignment = markedAssignments?.find(
                (marked) => marked.assignment_id.toString() === assignment.id,
            )

            return {
                id: markedAssignment?.id || undefined,
                period: currentPeriod?.period || '',
                term: currentPeriod?.term || '',
                session: currentPeriod?.session || '',
                assignment_id: assignment.id,
                student_id: selectedStudent?.id || '',
                subject_id: assignment?.subject_id,
                question: assignment?.question,
                question_number: assignment?.question_number,
                question_type: 'theory',
                question_mark: assignment?.question_mark,
                answer: textAnswers[assignment.id] || '',
                correct_answer: assignment?.answer,
                submitted: 'true',
                teacher_mark: teacherMarks[assignment.id] || '',
                week: selectedWeek,
            }
        })

        // Use appropriate API based on whether assignments have been marked before
        const apiFunction = hasBeenMarked
            ? editMarkedTheoryAssignment
            : submitMarkedTheoryAssignment
        // const isPending = hasBeenMarked ? isPendingEditMarkedTheoryAssignment : isPendingMarkedTheoryAssignment

        apiFunction(submissionPayload, {
            onSuccess: () => {
                refetchMarkedAssignments()
                // Invalidate queries for real-time updates in results section
                queryClient.invalidateQueries({ queryKey: ['GET_MARKED_ASSIGNMENT_BY_STUDENT_ID'] })
                queryClient.invalidateQueries({ queryKey: ['GET_SUBMITTED_ASSIGNMENT'] })
                toastUtil(
                    'Success',
                    hasBeenMarked
                        ? 'Assignment updated successfully!'
                        : 'Assignment marked successfully!',
                    'success',
                )
                // Don't clear teacher marks after successful submission to maintain state
            },
            //eslint-disable-next-line
            onError: (error: any) => {
                const errorMessage =
                    error?.response?.data?.message ||
                    error?.message ||
                    (hasBeenMarked
                        ? 'Failed to update assignment'
                        : 'Failed to mark assignment')
                toastUtil('Error', errorMessage, 'danger')
            },
        })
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

    const isLoading =
        isLoadingAssignments || isLoadingSubmitted || isLoadingMarked
    const hasQuestions = assignments && assignments.length > 0
    // const allAnswered =
    //     hasQuestions &&
    //     assignments.every(
    //         (q) => textAnswers[q.id] && textAnswers[q.id].trim() !== '',
    //     )

    // Check if all teacher marks are filled
    const allMarksEntered =
        hasQuestions &&
        assignments.every(
            (assignment) =>
                teacherMarks[assignment.id] &&
                teacherMarks[assignment.id].trim() !== '',
        )

    // Check if assignments have been marked before
    const hasBeenMarked = markedAssignments && markedAssignments.length > 0
    const isMarkingInProgress = hasBeenMarked
        ? isPendingEditMarkedTheoryAssignment
        : isPendingMarkedTheoryAssignment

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

    console.log({
        theoryAnswers,
        submittedAssignments,
        sid: selectedStudent?.id,
        isSubmitted,
        teacherMarks,
    })

    return (
        <div className="flex-1 py-6">
            <div className="space-y-4">
                {/* Assignment Status */}
                {markedAssignments && markedAssignments.length > 0 && (
                    <Card className="bg-green-50 border-green-200">
                        <div className="flex flex-col md:flex-row items-center p-0 md:gap-3 md:p-0">
                            <FaFlagCheckered className="text-green-600 text-2xl" />
                            <div>
                                <h4 className="font-semibold text-green-800 text-center md:text-start">
                                    {`${selectedStudent?.firstname}
                                    ${selectedStudent?.surname}`}
                                </h4>
                                <p className="text-green-600 text-sm text-center md:text-start">
                                    Theory Assignment marked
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
                                        (total, assignment) =>
                                            total +
                                            parseInt(
                                                assignment?.question_mark ||
                                                    '0',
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
                                        // Calculate student's score based on teacher marks
                                        let studentScore = 0
                                        const totalMarks =
                                            assignments?.reduce(
                                                (total, assignment) =>
                                                    total +
                                                    parseInt(
                                                        assignment?.question_mark ||
                                                            '0',
                                                    ),
                                                0,
                                            ) || 0

                                        // Sum up teacher marks
                                        assignments?.forEach((assignment) => {
                                            const teacherMark =
                                                teacherMarks[assignment.id]
                                            if (
                                                teacherMark &&
                                                teacherMark.trim() !== ''
                                            ) {
                                                studentScore +=
                                                    parseFloat(teacherMark)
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
                {assignments?.map((assignment, index) => (
                    <Card
                        key={assignment.id}
                        className="shadow-sm hover:shadow-md transition-shadow duration-200"
                    >
                        <div className="">
                            {/* Question */}
                            <div className="mb-[8px]">
                                <h4 className="font-medium text-lg text-gray-900 mb-4">
                                    {index + 1}. {assignment?.question}
                                </h4>
                                <div className="text-sm text-blue-700 font-medium mb-2">
                                    {assignment?.question_mark} mark(s)
                                </div>
                                {/* Correct Answer Display */}
                                <div className="bg-green-50 border border-green-200 rounded-lg p-2 md:p-3 mb-0">
                                    <div className="text-sm font-semibold text-green-800 mb-1">
                                        Correct Answer:
                                    </div>
                                    <div className="text-sm text-green-700">
                                        {assignment?.answer ||
                                            'No correct answer provided'}
                                    </div>
                                </div>
                            </div>

                            {/* Student Answer Display */}
                            <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 md:p-3 mb-4">
                                <div className="text-sm font-semibold text-gray-800 mb-1">
                                    Student Answer:
                                </div>
                                <div className="text-sm text-gray-700 whitespace-pre-wrap">
                                    {textAnswers[assignment.id] ||
                                        'No answer provided'}
                                </div>
                            </div>

                            {/* Teacher Mark Input */}
                            <div className="space-y-2 mt-4">
                                <label className="block text-sm font-semibold text-gray-700">
                                    Mark ({teacherMarks[assignment.id] || '0'} /{' '}
                                    {assignment?.question_mark}):
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max={assignment?.question_mark || '0'}
                                    step="0.1"
                                    value={teacherMarks[assignment.id] || ''}
                                    placeholder="Enter mark"
                                    className="w-full md:max-w-[200px] border rounded-[10px] p-[10px]"
                                    onChange={(e) =>
                                        handleTeacherMarkChange(
                                            assignment.id,
                                            e.target.value,
                                            assignment?.question_mark || '0',
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </Card>
                ))}

                {/* Mark Assignment Button */}
                {
                    <div className="flex justify-center pt-6">
                        <Button
                            variant="solid"
                            size="lg"
                            disabled={!allMarksEntered || isMarkingInProgress}
                            loading={isMarkingInProgress}
                            className="px-8 py-3"
                            onClick={handleMarkAssignment}
                        >
                            {isMarkingInProgress
                                ? hasBeenMarked
                                    ? 'Updating...'
                                    : 'Marking...'
                                : hasBeenMarked
                                  ? 'Update Assignment'
                                  : 'Mark Assignment'}
                        </Button>
                    </div>
                }
            </div>
        </div>
    )
}

export default StudentTheorySubmissions
