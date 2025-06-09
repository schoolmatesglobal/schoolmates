import { Button, Dialog } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toastUtil } from '@/utils/toastUtil'
import { useAtomValue } from 'jotai'
import { useCallback, useMemo, useState } from 'react'
import {
    findEmptyActivities,
    findEmptyScoreSubjects,
} from '../../../util/constant'
import { useCompute } from '../../../util/useCompute'
import {
    abacusAtom,
    additionalCredsAtom2,
    computedSubjectsAtom2,
    extraActivitiesAtom,
    hosCommentAtom,
    schoolOpenedAtom,
    selectedStudentAtom,
    tagValuesAtom,
    teacherCommentAtom2,
    timesAbsentAtom,
    timesPresentAtom,
} from '../../../util/store'
import { ConfirmDialog } from '@/components/shared'
import { useView } from '@/views/dashboard/results/results-view/util/useView'

const SecondHalfFooter = ({
    hasMonitoringData,
    hasAbacus,
    hasExtraActivities,
}: {
    hasMonitoringData: boolean
    hasAbacus: boolean
    hasExtraActivities: boolean
}) => {
    // const user = useSessionUser((state) => state.user)
    const [openModal, setOpenModal] = useState(false)
    const teacherComment = useAtomValue(teacherCommentAtom2)
    const hosComment = useAtomValue(hosCommentAtom)
    const computedSubjects = useAtomValue(computedSubjectsAtom2)
    const schoolOpened = useAtomValue(schoolOpenedAtom)
    const timesPresent = useAtomValue(timesPresentAtom)
    const timesAbsent = useAtomValue(timesAbsentAtom)
    const abacus = useAtomValue(abacusAtom)
    const extraActivities = useAtomValue(extraActivitiesAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const additionalCreds = useAtomValue(additionalCredsAtom2)

    const {
        getDynamicEndTermResult: { refetch: refetchEndOfTermResult },
        addEndOfTermResult: {
            mutate: mutateEndOfTermResult,
            isPending: isPendingEndOfTermResult,
        },
        user,
    } = useCompute()

    const { getDynamicEndTermResult } = useView()

    const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    const emptyActivities = findEmptyActivities(extraActivities)

    const newResults = useCallback(() => {
        return computedSubjects?.map((x) => ({
            subject: x.subject,
            score: x.score,
        }))
    }, [computedSubjects])

    const pupilReport = useMemo(() => {
        return (
            additionalCreds?.pupil_report?.map((ac) => {
                return {
                    ...ac,
                    // score: ac?.score,
                    score: ac?.score?.value || ac?.score,
                }
            }) ?? []
        )
    }, [additionalCreds?.pupil_report])

    const psychomotorPerformance = useMemo(() => {
        return (
            additionalCreds?.psychomotor_performance?.map((ac) => {
                return {
                    ...ac,
                    // score: ac?.score,
                    score: ac?.score?.value || ac?.score,
                }
            }) ?? []
        )
    }, [additionalCreds?.psychomotor_performance])

    const handleComputeClick = () => {
        if (
            !additionalCreds?.school_opened ||
            !additionalCreds?.times_present
        ) {
            toastUtil(
                'Fill Up Attendance',
                `Please ensure all attendance field is filled`,
                'warning',
            )
            return
        }
        if (
            // (hasMonitoringData && psychomotorPerformance?.length === 0) ||
            // (hasMonitoringData && pupilReport?.length === 0) ||
            // (hasMonitoringData &&
            //     pupilReport?.some((pr) => pr.score === undefined)) ||
            // (hasMonitoringData &&
            //     psychomotorPerformance?.some((pr) => pr.score === undefined))
            (hasMonitoringData &&
                additionalCreds?.psychomotor_performance?.length === 0) ||
            (hasMonitoringData &&
                additionalCreds?.pupil_report?.length === 0) ||
            (hasMonitoringData &&
                (pupilReport?.some((pr) => pr.score === undefined) ||
                    pupilReport?.length === 0)) ||
            (hasMonitoringData &&
                (psychomotorPerformance?.some((pr) => pr.score === undefined) || 
                    psychomotorPerformance?.length === 0))
        ) {
            toastUtil(
                'Psychomotor / Pupil Report',
                `Please select all values for student's report`,
                'warning',
            )
            return
        }
        if (hasAbacus && !abacus?.name) {
            toastUtil(
                'No Abacus Value',
                `Please select an Abacus score`,
                'warning',
            )
            return
        }
        if (hasExtraActivities && emptyActivities) {
            toastUtil(
                'No Extra Curricular Activity',
                `Please select atleast one activity`,
                'warning',
            )
            return
        }
        if (emptyScoreSubjects) {
            toastUtil(
                'Empty Subject(s)',
                `Please fill: ${emptyScoreSubjects}`,
                'warning',
            )
            return
        }
        if (!teacherComment) {
            toastUtil(
                `No Teacher's Comment`,
                `Please add a teacher's comment.`,
                'warning',
            )
            return
        }
        if (!hosComment) {
            toastUtil(
                `No HOS's Comment`,
                `Please add a HOS's comment.`,
                'warning',
            )
            return
        }

        setOpenModal(true)
    }

    const handleDialogConfirm = () => {
        mutateEndOfTermResult(
            {
                student_id: String(selectedStudent?.id),
                student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                admission_number: selectedStudent?.admission_number,
                class_name: selectedStudent?.present_class,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
                school_opened: additionalCreds?.school_opened,
                times_present: additionalCreds?.times_present,
                times_absent: additionalCreds?.times_absent,
                results: newResults(),
                affective_disposition:
                    additionalCreds?.affective_disposition ?? [],
                psychomotor_skills: additionalCreds?.psychomotor_skills ?? [],
                pupil_report: pupilReport ?? [],
                psychomotor_performance: psychomotorPerformance ?? [],
                // additionalCreds?.psychomotor_performance ?? [],
                teacher_comment: teacherComment,
                teacher_id: user.id,
                hos_comment: hosComment,
                hos_id: user.id,
                performance_remark: teacherComment,
                abacus: {
                    name: user?.campus?.includes('College')
                        ? 'Good'
                        : abacus?.name?.value,
                },
                extra_curricular_activities: extraActivities ?? [],
            },
            {
                onSuccess: () => {
                    refetchEndOfTermResult()
                    getDynamicEndTermResult.refetch()
                    setOpenModal(false)
                    toastUtil(
                        `Result Computed`,
                        `Second Half Result computed successfully`,
                        'success',
                    )
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        `Result Not Computed`,
                        `Second Half Result computation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    console.log({
        additionalCreds,
        pupilReport,
        psychomotorPerformance,
        extraActivities,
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
                        Compute Second Half Result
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
                            loading={isPendingEndOfTermResult}
                            onClick={handleDialogConfirm}
                        >
                            Yes, Compute
                        </Button>
                    </div>
                </div>
            </Dialog> */}
            <ConfirmDialog
                confirmButtonProps={{
                    loading: isPendingEndOfTermResult,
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

export default SecondHalfFooter
