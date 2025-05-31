import { ConfirmDialog } from '@/components/shared'
import { Button } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toastUtil } from '@/utils/toastUtil'
import { useAtomValue } from 'jotai'
import { useCallback, useState } from 'react'
import { findEmptyScoreSubjects } from '../../../util/constant'
import {
    computedSubjectsAtom,
    scoreSettingsAtom,
    selectedStudentAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import { useView } from '@/views/dashboard/results/results-view/util/useView'

const FirstHalfFooter = () => {
    const user = useSessionUser((state) => state.user)
    const [openModal, setOpenModal] = useState(false)
    const teacherComment = useAtomValue(teacherCommentAtom)
    const computedSubjects = useAtomValue(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    // const ptsValues = useAtomValue(ptsValuesAtom)
    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const {
        addMidTermResult: {
            isPending: isPendingMidtermResult,
            mutate: mutateMidTermResult,
        },
        getDynamicMidTermResult: { refetch: refetchMdR },
        getDynamicFirstAssessResult: { refetch: refetchFdR },
        getDynamicSecondAssessResult: { refetch: refetchSdR },
        getDynamicThirdAssessResult: { refetch: refetchTdR },
    } = useCompute()

    const {
        getDynamicMidTermResult: mdr2,
        getDynamicMidTermResult2: mdr3,
        getDynamicFirstAssessResult: fdr2,
        getDynamicFirstAssessResult2: fdr3,  
        getDynamicSecondAssessResult: sdr2,
        getDynamicSecondAssessResult2: sdr3,
        getDynamicThirdAssessResult: tdr2,
        getDynamicThirdAssessResult2: tdr3,
    } = useView()

    const isDefaultScore = scoreSettings?.segments?.length === 2

    const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    const refetch = () => {
        if (tagValues.assessment?.value === 'First Assessment') {
            refetchFdR()
            fdr2.refetch()
            fdr3.refetch()
        } else if (tagValues.assessment?.value === 'Second Assessment') {
            refetchSdR()
            sdr2.refetch()
            sdr3.refetch()
        } else if (tagValues.assessment?.value === 'Third Assessment') {
            refetchTdR()
            tdr2.refetch()
            tdr3.refetch()
        } else {
            refetchMdR()
            mdr2.refetch()
            mdr3.refetch()
        }
    }

    const toastMessage =
        tagValues?.assessment?.value === 'First Assessment'
            ? 'First Assessment'
            : tagValues?.assessment?.value === 'Second Assessment'
              ? 'Second Assessment'
              : tagValues?.assessment?.value === 'Third Assessment'
                ? 'Third Assessment'
                : 'Midterm'
    const assessment =
        tagValues?.assessment?.value === 'First Assessment'
            ? 'first_assesment'
            : tagValues?.assessment?.value === 'Second Assessment'
              ? 'second_assesment'
              : tagValues?.assessment?.value === 'Third Assessment'
                ? 'third_assesment'
                : 'midterm'

    const newResults = useCallback(() => {
        return computedSubjects?.map((x) => ({
            subject: x.subject,
            score: x.score,
        }))
    }, [computedSubjects])

    const handleComputeClick = () => {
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
                "No Teacher's Comment",
                "Please add a teacher's comment.",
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
                class_name: selectedStudent?.class,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                session: tagValues.session?.value,
                result_type: assessment,
                results: newResults(),
                teacher_comment: teacherComment,
                teacher_id: user.id,
            },
            {
                onSuccess: () => {
                    refetch()
                    setOpenModal(false)
                    toastUtil(
                        'Computed Result',
                        `${toastMessage} Result computed successfully`,
                        'success',
                    )
                },
                onError: (error) => {
                    console.error({ error })
                    toastUtil(
                        'Computed Result',
                        `${toastMessage} Result computation failed`,
                        'danger',
                    )
                },
            },
        )
    }

    console.log({ isDefaultScore, tagValues })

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
