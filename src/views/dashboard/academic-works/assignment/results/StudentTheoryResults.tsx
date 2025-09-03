import { Card, Spinner } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
import { selectedStudentAtom, studentTheoryAnswersAtom } from './util/store'
import { useResults } from './util/useResults'
import { toastUtil } from '@/utils/toastUtil'

interface StudentTheoryResultsProps {
    selectedWeek: string
    selectedSubject: string
    selectedType: string
}

const StudentTheoryResults = ({
    selectedWeek,
    selectedSubject,
    selectedType,
}: StudentTheoryResultsProps) => {
    const { user, isStudent } = useDesignation()
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const selectedStudentAll = isStudent ? user : selectedStudent

    const {
        getAssignment: { data: assignments, isLoading: isLoadingAssignments },
        getSubmittedAssignment: {
            data: submittedAssignments,
            isLoading: isLoadingSubmitted,
        },
        getMarkedAssignmentByStudentId: {
            data: markedAssignments,
            isLoading: isLoadingMarked,
        },
        submitAssignmentResult: {
            mutate: submitAssignmentResult,
            // isPending: isSubmitting,
        },
        currentPeriod,
    } = useResults()

    const [theoryAnswers, setTheoryAnswers] = useAtom(studentTheoryAnswersAtom)
    const [textAnswers, setTextAnswers] = useState<Record<string, string>>({})
    const [teacherMarks, setTeacherMarks] = useState<Record<string, string>>({})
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
        } else {
            setTheoryAnswers([])
            setTextAnswers({})
            setIsSubmitted(false)
        }
    }, [submittedAssignments, isSubmitted, selectedStudentAll?.id])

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
        }
    }, [selectedWeek, selectedSubject, selectedType, isSubmitted])

    // Prefill teacher marks from marked assignments (for display only)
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
    }, [markedAssignments, selectedStudentAll?.id])

    const isLoading =
        isLoadingAssignments || isLoadingSubmitted || isLoadingMarked
    const hasQuestions = assignments && assignments.length > 0

    // Check if assignments have been marked before
    const hasBeenMarked = markedAssignments && markedAssignments.length > 0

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

    if (!hasQuestions) {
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

    if (isSubmitted && !hasBeenMarked) {
        return (
            <div className="flex-1 py-6">
                <div className="flex flex-col items-center justify-center h-64">
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-gray-700">
                            Assignment Not Marked
                        </h3>
                        <p className="text-gray-500 mt-2">
                            This assignment has been submitted but not yet
                            marked by the teacher.
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    const handleSubmitResult = () => {
        // Calculate student's score based on teacher marks
        let studentScore = 0
        const totalMarks =
            assignments?.reduce(
                (total, assignment) =>
                    total + parseInt(assignment?.question_mark || '0'),
                0,
            ) || 0

        // Sum up teacher marks
        assignments?.forEach((assignment) => {
            const teacherMark = teacherMarks[assignment.id]
            if (teacherMark && teacherMark.trim() !== '') {
                studentScore += parseFloat(teacherMark)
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
                question_type: 'theory' as const,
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
        theoryAnswers,
        handleSubmitResult,
    })

    return (
        <div className="flex-1 py-6">
            <div className="space-y-4">
                {/* Total Questions and Marks Display */}
                <div className="flex justify-center items-center gap-4 mb-6">
                    {/* Student Score Display */}
                    {isSubmitted && hasBeenMarked && (
                        <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                            <div className="flex items-center gap-2 md:gap-3">
                                {/* Student Score */}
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
                                            assignments?.forEach(
                                                (assignment) => {
                                                    const teacherMark =
                                                        teacherMarks[
                                                            assignment.id
                                                        ]
                                                    if (
                                                        teacherMark &&
                                                        teacherMark.trim() !==
                                                            ''
                                                    ) {
                                                        studentScore +=
                                                            parseFloat(
                                                                teacherMark,
                                                            )
                                                    }
                                                },
                                            )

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
                                                    (total, assignment) =>
                                                        total +
                                                        parseInt(
                                                            assignment?.question_mark ||
                                                                '0',
                                                        ),
                                                    0,
                                                ) || 0

                                            // Sum up teacher marks
                                            assignments?.forEach(
                                                (assignment) => {
                                                    const teacherMark =
                                                        teacherMarks[
                                                            assignment.id
                                                        ]
                                                    if (
                                                        teacherMark &&
                                                        teacherMark.trim() !==
                                                            ''
                                                    ) {
                                                        studentScore +=
                                                            parseFloat(
                                                                teacherMark,
                                                            )
                                                    }
                                                },
                                            )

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
                                        Percentage Score
                                    </div>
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

                            {/* Teacher Mark Display (Read-only) */}
                            {hasBeenMarked && (
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-2 md:p-3">
                                    <div className="text-sm font-semibold text-blue-800 mb-1">
                                        Teacher Mark:
                                    </div>
                                    <div className="text-lg font-bold text-blue-800">
                                        {teacherMarks[assignment.id] || '0'} /{' '}
                                        {assignment?.question_mark} marks
                                    </div>
                                </div>
                            )}
                        </div>
                    </Card>
                ))}

                {/* Submit Result Button */}
                {/* <div className="flex justify-center pt-6">
                    <Button
                        variant="solid"
                        size="lg"
                        disabled={
                            !assignments ||
                            assignments.length === 0 ||
                            isSubmitting
                        }
                        className="px-8 py-3"
                        loading={isSubmitting}
                        onClick={handleSubmitResult}
                    >
                        Submit Result
                    </Button>
                </div> */}
            </div>
        </div>
    )
}

export default StudentTheoryResults
