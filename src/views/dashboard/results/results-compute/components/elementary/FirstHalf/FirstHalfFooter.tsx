import { Button, Dialog, Notification, toast } from '@/components/ui'
import { notificationOptions } from '@/config'
import { useAtomValue } from 'jotai'
import { useEffect, useState, useCallback } from 'react'
import { useSessionUser } from '@/store/authStore'
import { findEmptyScoreSubjects } from '../../../util/constant'
import { useCompute } from '../../../util/hook'
import {
    teacherCommentAtom,
    computedSubjectsAtom,
    selectedStudentAtom,
    tagValuesAtom,
} from '../../../util/store'

const FirstHalfFooter = () => {
    const user = useSessionUser((state) => state.user)
    const [openModal, setOpenModal] = useState(false)
    const teacherComment = useAtomValue(teacherCommentAtom)
    const computedSubjects = useAtomValue(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const {
        addMidTermResult: {
            isPending: isPendingMidtermResult,
            mutate: mutateMidTermResult,
        },
        getMidTermResult: { refetch: refetchMidTermResult },
    } = useCompute()

    const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    const newResults = useCallback(() => {
        return computedSubjects?.map((x) => ({
            subject: x.subject,
            score: x.score,
        }))
    }, [computedSubjects])

    const handleComputeClick = () => {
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
        setOpenModal(true)
    }

    const handleDialogConfirm = () => {
        mutateMidTermResult(
            {
                student_id: selectedStudent?.id,
                student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                admission_number: selectedStudent?.admission_number,
                class_name: selectedStudent?.class,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
                result_type: 'midterm',
                results: newResults(),
                teacher_comment: teacherComment,
                teacher_id: user.id,
            },
            {
                onSuccess: () => {
                    refetchMidTermResult()
                    setOpenModal(false)
                    toast.push(
                        <Notification
                            customIcon
                            closable
                            title="Computed"
                            type="success"
                        >
                            <p className="text-[14px] text-white/80">
                                First Half Result computed successfully
                            </p>
                        </Notification>,
                        notificationOptions,
                    )
                },
                onError: (error) => {
                    console.error({ error })
                    toast.push(
                        <Notification
                            customIcon
                            closable
                            title="Computed"
                            type="danger"
                        >
                            <p className="text-[14px] text-white/80">
                                First Half Result computation failed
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
            </Dialog>
        </div>
    )
}

export default FirstHalfFooter
