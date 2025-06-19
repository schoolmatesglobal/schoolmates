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
import { useView } from '../../../../view/util/useView'
// import { useView } from '@/views/dashboard/results/results-view/util/useView'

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
        getDynamicFourthAssessResult: { refetch: refetchFtdR },
    } = useCompute()

    const {
        getDynamicMidTermResult2: mdr3,
        getDynamicFirstAssessResult2: fdr3,
        getDynamicSecondAssessResult2: sdr3,
        getDynamicThirdAssessResult2: tdr3,
        getDynamicFourthAssessResult2: ftdr3,
        getDynamicEndTermResult,
    } = useView()

    const isDefaultScore = scoreSettings?.segments?.length === 2

    const emptyScoreSubjects = findEmptyScoreSubjects(computedSubjects)

    const refetch = () => {
        if (tagValues.assessment?.value === 'First Assessment') {
            refetchFdR()
            fdr3.refetch()
            getDynamicEndTermResult.refetch()
        } else if (tagValues.assessment?.value === 'Second Assessment') {
            refetchSdR()
            sdr3.refetch()
            getDynamicEndTermResult.refetch()
        } else if (tagValues.assessment?.value === 'Third Assessment') {
            refetchTdR()
            tdr3.refetch()
            getDynamicEndTermResult.refetch()
        } else if (tagValues.assessment?.value === 'Fourth Assessment') {
            refetchFtdR()
            ftdr3.refetch()
            getDynamicEndTermResult.refetch()
        } else {
            refetchMdR()
            mdr3.refetch()
            getDynamicEndTermResult.refetch()
        }
    }

    const toastMessage =
        tagValues?.assessment?.value === 'First Assessment'
            ? 'First Assessment'
            : tagValues?.assessment?.value === 'Second Assessment'
              ? 'Second Assessment'
              : tagValues?.assessment?.value === 'Third Assessment'
                ? 'Third Assessment'
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? 'Fourth Assessment'
                  : 'Midterm'
    const assessment =
        tagValues?.assessment?.value === 'First Assessment'
            ? 'first_assesment'
            : tagValues?.assessment?.value === 'Second Assessment'
              ? 'second_assesment'
              : tagValues?.assessment?.value === 'Third Assessment'
                ? 'third_assesment'
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? 'fourth_assesment'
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
                class_name: selectedStudent?.present_class,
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

    console.log({ isDefaultScore, tagValues, selectedStudent })

    return (
        <div className="w-full flex justify-end">
            <div className="flex items-center gap-2 pt-0 pb-10">
                <Button variant="solid" onClick={handleComputeClick}>
                    Compute Result
                </Button>
            </div>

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
