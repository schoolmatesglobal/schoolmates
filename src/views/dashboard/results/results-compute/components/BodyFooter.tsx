import { Button, Dialog, Notification, toast } from '@/components/ui'
import { notificationOptions } from '@/config'
import { useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
import { findEmptyScoreSubjects } from '../util/constant'
import {
    computedSubjectsAtom,
    selectedStudentAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../util/store'
import { useCompute } from '../util/hook'
import { useSessionUser } from '@/store/authStore'

const BodyFooter = () => {

    
    const user = useSessionUser((state) => state.user)

    const [openModal, setOpenModal] = useState(false)
    const teacherComment = useAtomValue(teacherCommentAtom)
    const computedSubjects = useAtomValue(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    // const teacherComment = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const {
        addMidTermResult: {
            isSuccess: isSuccessMidtermResult,
            isError: isErrorMidtermResult,
            error: errorMidtermResult,
            isPending: isPendingMidtermResult,
            mutate: mutateMidTermResult,
        },
        getMidTermResult: { refetch: refetchMidTermResult },
    } = useCompute()

    const cs = findEmptyScoreSubjects(computedSubjects)

    const newResults = () => {
        return computedSubjects?.map((x) => ({
            subject: x.subject,
            score: x.score,
        }))
    }

    console.log({
        cs,
        isPendingMidtermResult,
        isSuccessMidtermResult,
        computedSubjects,
        newResults: newResults(),
    })

    useEffect(() => {
        if (isErrorMidtermResult) {
            console.log({ errorMidtermResult })
        }
        if (isSuccessMidtermResult) {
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
                        Result computed successfully
                    </p>
                </Notification>,
                notificationOptions,
            )
        }
    }, [isSuccessMidtermResult])

    return (
        <div className="w-full flex justify-end">
            <div className="flex items-center gap-2 pt-0 pb-10">
                {/* <Button
                    // variant="outline"
                    onClick={() => {
                        setOpenModal(true)
                    }}
                >
                    Clear All
                </Button> */}
                <Button
                    variant="solid"
                    onClick={() => {
                        if (!teacherComment) {
                            toast.push(
                                <Notification
                                    customIcon
                                    closable
                                    title="No Comment"
                                    type="warning"
                                >
                                    <p className="text-[14px] text-white/80">
                                        Please add a comment.
                                    </p>
                                </Notification>,
                                notificationOptions,
                            )
                        }
                        if (cs) {
                            toast.push(
                                <Notification
                                    customIcon
                                    closable
                                    title="Empty Subject(s)"
                                    type="warning"
                                >
                                    <p className="text-[14px] text-white/80">
                                        Please fill: {cs}
                                    </p>
                                </Notification>,
                                notificationOptions,
                            )
                        }
                        if (!cs && teacherComment) {
                            setOpenModal(true)
                        }
                        // toast.push(
                        //     <Notification
                        //         customIcon
                        //         closable
                        //         title="Computed"
                        //         type="warning"
                        //     >
                        //         <p className="text-[14px] text-white/80">
                        //             Result computed successfully
                        //         </p>
                        //     </Notification>,
                        //     notificationOptions,
                        // )
                    }}
                >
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
                        Compute Result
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
                        <Button
                            onClick={() => {
                                setOpenModal(false)
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            loading={isPendingMidtermResult}
                            onClick={() => {
                                // setOpenModal(true)

                                // console.log({ ck: newResults() })

                                mutateMidTermResult({
                                    student_id: selectedStudent?.id,
                                    student_fullname: `${selectedStudent?.surname} ${selectedStudent?.firstname} ${selectedStudent?.middlename}`,
                                    admission_number:
                                        selectedStudent?.admission_number,
                                    class_name: selectedStudent?.class,
                                    period: tagValues.period?.value,
                                    term: tagValues.term?.value,
                                    session: tagValues.session?.value,
                                    result_type: 'midterm',
                                    results: newResults(),
                                    teacher_comment: teacherComment,
                                    teacher_id: user.id,
                                })

                                // if (isSuccessMidtermResult) {
                                //     refetchMidTermResult()
                                //     setOpenModal(false)
                                //     toast.push(
                                //         <Notification
                                //             customIcon
                                //             closable
                                //             title="Computed"
                                //             type="success"
                                //         >
                                //             <p className="text-[14px] text-white/80">
                                //                 Result computed successfully
                                //             </p>
                                //         </Notification>,
                                //         notificationOptions,
                                //     )
                                // }
                            }}
                        >
                            Yes, Compute
                        </Button>
                    </div>
                </div>
            </Dialog>
        </div>
    )
}

export default BodyFooter
