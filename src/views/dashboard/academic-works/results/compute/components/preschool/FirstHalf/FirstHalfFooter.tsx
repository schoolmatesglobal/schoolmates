import { ConfirmDialog } from '@/components/shared'
import { Button } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toastUtil } from '@/utils/toastUtil'
import { useAtomValue } from 'jotai'
import { useState } from 'react'
import {
    cognitiveDevelopmentAtom,
    evaluationReportAtom,
    extraActivitiesPreAtom,
    headOfNurseryCommentPreAtom,
    // PreschoolEvaluation,
    selectedStudentAtom,
    tagValuesAtom,
    teacherCommentPreAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import { PreschoolEvaluation } from '@/@types/common'
import { useView } from '../../../../view/util/useView'
// import { useView } from '@/views/dashboard/results/results-view/util/useView'

const FirstHalfFooter = () => {
    const user = useSessionUser((state) => state.user)
    const [openModal, setOpenModal] = useState(false)
    const teacherComment = useAtomValue(teacherCommentPreAtom)
    const headOfNurseryComment = useAtomValue(headOfNurseryCommentPreAtom)
    const evaluationReport = useAtomValue(evaluationReportAtom)
    const cognitiveDevelopment = useAtomValue(cognitiveDevelopmentAtom)
    const extraActivities = useAtomValue(extraActivitiesPreAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getPreschoolSubjects: {
            data: preSchoolSubjects,
            // isFetching: isFetchingPreSchoolSubjects,
        },
        // getPrincipalComments: {
        //     data: principalComments,
            // isFetching: isFetchingPrincipalComments,
        // },
        getPreschoolCompiledResults,
        addPreschoolResult: {
            mutate: addPreschoolResult,
            isPending: isPendingPreschoolResult,
        },
    } = useCompute()

    const {
        getPreschoolCompiledResults: { refetch: refetchCompiledResultsView },
    } = useView()

    const preSchoolCog = preSchoolSubjects?.filter(
        ({ category }) => category === 'Cognitive Development',
    )
    const preSchoolEva = preSchoolSubjects?.filter(
        ({ category }) => category === 'Evaluation Report',
    )

    const checkAllSelectsFilled = (
        reportArray: PreschoolEvaluation[],
        // reportArray: PreschoolEvaluation[],
        category: string,
    ) => {
        if (!reportArray?.length || !preSchoolSubjects?.length) {
            return false
        }

        const relevantSubjects = preSchoolSubjects.filter(
            (subj) => subj.category === category,
        )

        if (!relevantSubjects.length) {
            return false
        }

        return relevantSubjects.some((subject) => {
            const reportSubject = reportArray.find(
                (item) => item.subject === subject.name,
            )

            if (!reportSubject) {
                return false
            }

            const subjectTopics = subject.topic.map((t) => t.name)
            const reportTopics = reportSubject.topic.map((t) => t.topic)

            return (
                subjectTopics.every((topic) => reportTopics.includes(topic)) &&
                reportSubject.topic.some(
                    (topic) => topic.score && topic.score !== '',
                )
            )
        })
    }

    // const checkExtraActivitiesHasChecked = () => {
    //     return (
    //         extraActivities?.some((activity) => activity.value === '1') || false
    //     )
    // }

    // const {
    //     addMidTermResult: {
    //         isPending: isPendingMidtermResult,
    //         mutate: mutateMidTermResult,
    //     },
    //     getDynamicMidTermResult: { refetch: refetchDynamicMidTermResult },
    // } = useCompute()

    // const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    // const newResults = useCallback(() => {
    //     return computedSubjects?.map((x) => ({
    //         subject: x.subject,
    //         score: x.score,
    //     }))
    // }, [computedSubjects])

    const handleComputeClick = () => {
        if (
            Array.isArray(preSchoolEva) &&
            preSchoolEva?.length > 0 &&
            !checkAllSelectsFilled(evaluationReport, 'Evaluation Report')
        ) {
            toastUtil(
                'Empty Evaluation Report',
                `All fields should not be empty`,
                'warning',
            )
            return
        }
        if (
            Array.isArray(preSchoolCog) &&
            preSchoolCog?.length > 0 &&
            !checkAllSelectsFilled(
                cognitiveDevelopment,
                'Cognitive Development',
            )
        ) {
            toastUtil(
                'Empty Cognitive Development',
                `All fields should not be empty`,
                'warning',
            )
            return
        }

        // if (!checkExtraActivitiesHasChecked()) {
        //     toastUtil(
        //         'Empty Extra Activities',
        //         `Please check at least one field`,
        //         'warning',
        //     )
        //     return
        // }

        if (!teacherComment) {
            toastUtil(
                "No Teacher's Comment",
                "Please add a teacher's comment.",
                'warning',
            )
            return
        }
        if (!headOfNurseryComment) {
            toastUtil(
                "No HON's Comment",
                "Please add a Head of Nursery's comment.",
                'warning',
            )
            return
        }
        setOpenModal(true)
    }

    const handleDialogConfirm = () => {
        addPreschoolResult(
            {
                school_opened: '0',
                times_present: '0',
                times_absent: '0',
                evaluation_report: evaluationReport,
                cognitive_development: cognitiveDevelopment,
                student_id: String(selectedStudent?.id),
                student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                admission_number: selectedStudent?.admission_number,
                class_name: selectedStudent?.present_class,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
                teacher_comment: teacherComment,
                teacher_id: user.id,
                hos_comment: headOfNurseryComment,
                hos_id: '1',
                // hos_id:
                //     (Array.isArray(principalComments) &&
                //         principalComments[0]?.hos_id) ||
                //     '1',
                extra_curricular_activities: extraActivities,
            },
            {
                onSuccess: () => {
                    // refetchDynamicMidTermResult()
                    getPreschoolCompiledResults.refetch()
                    refetchCompiledResultsView()
                    setOpenModal(false)
                    toastUtil(
                        'Computed Result',
                        `First Half Result computed successfully`,
                        'success',
                    )
                },
                onError: (error) => {
                    console.error({ error })
                    toastUtil(
                        'Computed Result',
                        `First Half Result computation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    // console.log({
    //     checkAllSelectsFilled: checkAllSelectsFilled(
    //         evaluationReport,
    //         'Evaluation Report',
    //     ),
    //     checkAllSelectsFilled2: checkAllSelectsFilled(
    //         cognitiveDevelopment,
    //         'Cognitive Development',
    //     ),
    // })
    console.log({
        cognitiveDevelopment,
        preSchoolSubjects,
        preSchoolEva,
        preSchoolCog,
    })

    return (
        <div className="w-full flex justify-end">
            <div className="flex items-center gap-2 pt-0 pb-10">
                <Button variant="solid" onClick={handleComputeClick}>
                    Compute Result
                </Button>
            </div>

            {/* <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
            >
                <div className="flex flex-col items-center">
                    <h5 className="mb-4 w-full flex justify-center text-center text-[24px]">
                        Compute First Half Result
                    </h5>

                    <img
                        src="/img/others/warning2.png"
                        alt="warning_image"
                        className="w-[100px] h-[100px]"
                    />
                    <p className="text-[18px] mb-8 px-[5px] mt-2">
                        Are you sure?
                    </p>

                    <div className="flex space-x-[20px] justify-center">
                        <Button onClick={() => setOpenModal(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            loading={isPendingMidtermResult}
                            onClick={handleDialogConfirm}
                        >
                            Yes, Compute
                        </Button>
                    </div>
                </div>
            </Dialog> */}
            <ConfirmDialog
                confirmButtonProps={{
                    loading: isPendingPreschoolResult,
                }}
                type="info"
                title="Compute Result"
                isOpen={openModal}
                onClose={() => setOpenModal(false)}
                onCancel={() => setOpenModal(false)}
                onConfirm={handleDialogConfirm}
            >
                {' '}
                <p>
                    {' '}
                    Are you sure you want to submit? This action can&apos;t be
                    undo.{' '}
                </p>
            </ConfirmDialog>
        </div>
    )
}

export default FirstHalfFooter
