import { Button, Dialog, Notification, toast } from '@/components/ui'
import { notificationOptions } from '@/config'
import { useSessionUser } from '@/store/authStore'
import { useAtomValue } from 'jotai'
import { useCallback, useState } from 'react'
import {
    findEmptyActivities,
    findEmptyScoreSubjects,
} from '../../../util/constant'
import { useCompute } from '../../../util/hook'
import {
    abacusAtom,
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

const SecondHalfFooter = () => {
    const user = useSessionUser((state) => state.user)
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

    const {
        getEndOfTermResult: { refetch: refetchEndOfTermResult },
        addEndOfTermResult: {
            mutate: mutateEndOfTermResult,
            isPending: isPendingEndOfTermResult,
            // isSucc
        },
    } = useCompute()

    const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    const emptyActivities = findEmptyActivities(extraActivities)

    const newResults = useCallback(() => {
        return computedSubjects?.map((x) => ({
            subject: x.subject,
            score: x.score,
        }))
    }, [computedSubjects])

    const handleComputeClick = () => {
        if (!timesPresent || !schoolOpened) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="Fill Up Attendance"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        Please ensure all attendance field is filled
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }
        if (!abacus?.name) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="No Abacus Value"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        Please select an Abacus score
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }
        if (emptyActivities) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="No Extra Curricular Activity"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        Please select atleast one activity
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }
        if (emptyScoreSubjects) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="Empty Subject(s)"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        Please fill: {emptyScoreSubjects}
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }
        if (!teacherComment) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="No Teacher's Comment"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        {`Please add a teacher's comment.`}
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }
        if (!hosComment) {
            toast.push(
                <Notification
                    customIcon
                    closable
                    title="No HOS's Comment"
                    type="warning"
                >
                    <p className="text-[14px] text-white/80">
                        {`Please add a HOS's comment.`}
                    </p>
                </Notification>,
                notificationOptions,
            )
            return
        }

        setOpenModal(true)
    }

    const handleDialogConfirm = () => {
        mutateEndOfTermResult(
            {
                student_id: selectedStudent?.id,
                student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                admission_number: selectedStudent?.admission_number,
                class_name: selectedStudent?.class,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
                school_opened: schoolOpened,
                times_present: timesPresent,
                times_absent: timesAbsent,
                results: newResults(),
                affective_disposition: [],
                psychomotor_skills: [],
                pupil_report: [],
                psychomotor_performance: [],
                teacher_comment: teacherComment,
                teacher_id: user.id,
                hos_comment: hosComment,
                hos_id: user.id,
                performance_remark: '',
                abacus: {
                    name: abacus?.name?.value,
                },
                extra_curricular_activities: extraActivities,
            },
            {
                onSuccess: () => {
                    refetchEndOfTermResult()
                    setOpenModal(false)
                    toast.push(
                        <Notification
                            customIcon
                            closable
                            title="Result Computed"
                            type="success"
                        >
                            <p className="text-[14px] text-white/80">
                                Second Half Result computed successfully
                            </p>
                        </Notification>,
                        notificationOptions,
                    )
                },
                onError: (err) => {
                    console.log({ err })
                    toast.push(
                        <Notification
                            customIcon
                            closable
                            title="Result Not Computed"
                            type="danger"
                        >
                            <p className="text-[14px] text-white/80">
                                Second Half Result computation failed
                            </p>
                        </Notification>,
                        notificationOptions,
                    )
                },
            },
        )
    }

    return (
        <div className="w-full flex justify-end">
            <div className="flex items-center gap-2 pt-0 pb-10">
                <Button variant="solid" onClick={handleComputeClick}>
                    Compute Result
                </Button>
            </div>

            <Dialog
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
            </Dialog>
        </div>
    )
}

export default SecondHalfFooter
