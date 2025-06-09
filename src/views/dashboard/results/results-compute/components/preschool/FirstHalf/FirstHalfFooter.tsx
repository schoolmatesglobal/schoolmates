import { ConfirmDialog } from '@/components/shared'
import { Button } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toastUtil } from '@/utils/toastUtil'
import { useAtomValue } from 'jotai'
import { useCallback, useState } from 'react'
import { findEmptyScoreSubjects } from '../../../util/constant'
import {
    computedSubjectsAtom,
    selectedStudentAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'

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
        getDynamicMidTermResult: { refetch: refetchDynamicMidTermResult },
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
            toastUtil(
                "No Teacher's Comment",
                "Please add a teacher's comment.",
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
        setOpenModal(true)
    }

    const handleDialogConfirm = () => {
        mutateMidTermResult(
            {
                student_id: selectedStudent?.id,
                student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                admission_number: selectedStudent?.admission_number,
                class_name: selectedStudent?.present_class,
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
                    refetchDynamicMidTermResult()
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
                    loading: isPendingMidtermResult,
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
