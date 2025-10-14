import CustomFileInput from '@/components/shared/CustomFileInput'
import { Button, Dialog, Spinner } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { HiPlus } from 'react-icons/hi'
import { isModalOpenAtom, lessonNoteDataAtom } from '../util/store'
import { useCreate } from '../util/useCreate'
import LessonNoteCard from './LessonNoteCard'
import ModalLabel from './ModalLabel'
import { PiBookBookmarkFill } from 'react-icons/pi'

interface Props {
    selectedWeek: string
    selectedSubject: string
    selectedSession: string
    selectedTerm: string
    weekOptions?: { value: string; label: string }[]
    triggerAdd: boolean
    setTriggerAdd: (value: boolean) => void
    onTriggerReset?: () => void
    subjects: { value?: string; label?: string }[]
}

const LessonNotes = ({
    selectedWeek,
    selectedSession,
    selectedTerm,
    selectedSubject,
    triggerAdd,
    setTriggerAdd,
    onTriggerReset,
    subjects,
}: Props) => {
    // const {
    //     getCurrentAcademicPeriod: { data: currentAcademicPeriod },
    // } = useHome()

    const { user } = useDesignation()

    const {
        getLessonNoteByClass: {
            data: lessonNotes,
            isLoading: isLoadingLessonNotes,
            refetch,
        },
        addLessonNote: {
            mutate: addLessonNote,
            isPending: isPendingLessonNote,
        },
        editLessonNote: {
            mutate: editLessonNote,
            isPending: isPendingEditLessonNote,
        },

        // approveLessonNote: {
        //     mutate: approveLessonNote,
        //     isPending: isPendingApproveLessonNote,
        // },
    } = useCreate()

    const [isModalOpen, setIsModalOpen] = useAtom(isModalOpenAtom)
    const [editingId, setEditingId] = useState('')
    const [lessonNoteData, setLessonNoteData] = useAtom(lessonNoteDataAtom)

    const allLoading = isLoadingLessonNotes

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setEditingId('')
    }

    const handleFileChange = async (e) => {
        const selectedFile = e.target.files[0]
        const validTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ]
        if (selectedFile) {
            if (!validTypes.includes(selectedFile.type)) {
                toastUtil('Error', 'Please upload a PDF file.', 'warning')
                setLessonNoteData({
                    ...lessonNoteData,
                    file: null,
                    fileName: '',
                    base64String: '',
                    error: 'Please upload a PDF file.',
                })

                return
            }
            if (selectedFile.size > 2 * 1024 * 1024) {
                toastUtil(
                    'Error',
                    'File size must be less than 2MB.',
                    'warning',
                )
                setLessonNoteData({
                    ...lessonNoteData,
                    file: null,
                    fileName: '',
                    base64String: '',
                    error: 'File size must be less than 2MB.',
                })
                // document.getElementById('fileInput').value = null
                return
            }
            const reader = new FileReader()
            reader.readAsDataURL(selectedFile)
            reader.onloadend = () => {
                setLessonNoteData({
                    ...lessonNoteData,
                    file: selectedFile,
                    fileName: selectedFile.name,
                    base64String: reader.result as string,
                    error: '',
                })
            }
        }
    }

    const handleAddNote = () => {
        addLessonNote(
            {
                staff_id: Number(user?.id),
                term: selectedTerm,
                session: selectedSession,
                week: Number(selectedWeek),
                subject_id: Number(selectedSubject),
                class_id: Number(user?.class_id),
                topic: lessonNoteData?.topic,
                description: lessonNoteData?.description,
                file: lessonNoteData?.base64String,
                file_name: lessonNoteData?.fileName,
            },
            {
                onSuccess: () => {
                    refetch()
                    setLessonNoteData({
                        topic: '',
                        description: '',
                        file: null,
                        fileName: '',
                        base64String: '',
                        error: '',
                    })
                    setIsModalOpen(false)
                    toastUtil(
                        'Success',
                        'Lesson note added successfully!',
                        'success',
                    )
                },
                onError: (error) => {
                    toastUtil('Error', error?.message, 'danger')
                },
            },
        )
    }

    const handleEditNote = () => {
        editLessonNote(
            {
                id: editingId,
                body: lessonNoteData?.file
                    ? {
                          topic: lessonNoteData?.topic,
                          description: lessonNoteData?.description,
                          file: lessonNoteData?.base64String,
                          file_name: lessonNoteData?.fileName,
                      }
                    : {
                          topic: lessonNoteData?.topic,
                          description: lessonNoteData?.description,
                      },
            },
            {
                onSuccess: () => {
                    refetch()
                    setLessonNoteData({
                        topic: '',
                        description: '',
                        file: null,
                        fileName: '',
                        base64String: '',
                        error: '',
                    })
                    setIsModalOpen(false)
                    toastUtil(
                        'Success',
                        'Lesson note edited successfully!',
                        'success',
                    )
                },
                onError: (error) => {
                    toastUtil('Error', error?.message, 'danger')
                },
            },
        )
    }

    const handleReset = () => {
        setLessonNoteData({
            ...lessonNoteData,
            file: null,
            fileName: '',
            base64String: '',
            error: '',
        })
        setEditingId('')
    }

    const onEditView = () => {
        setTriggerAdd(true)
    }

    const subjectName =
        subjects?.find((itm) => Number(itm.value) === Number(selectedSubject))
            ?.label || ''

    // Watch for triggerAdd changes from parent
    useEffect(() => {
        if (triggerAdd === true) {
            setIsModalOpen(true)
            // Reset the trigger after handling
            onTriggerReset?.()
        }
    }, [triggerAdd])

    console.log({
        subjects,
        subjectName,
        lessonNoteData,
        user,
        selectedSession,
        selectedTerm,
        selectedSubject,
        lessonNotes,
        editingId,
    })

    return (
        <>
            {/* Lesson note content */}
            <div className="flex-1 min-h-[300px] py-6">
                {allLoading ? (
                    /* Loading State */
                    <div className="flex items-center justify-center min-h-[200px]">
                        <div className="text-center flex flex-col justify-center items-center">
                            <Spinner enableTheme={false} size={40} />
                            <p className="text-gray-500 mt-[20px]">
                                Loading questions...
                            </p>
                        </div>
                    </div>
                ) : lessonNotes && lessonNotes?.length > 0 ? (
                    /* Display Lesson notes */
                    <div className="space-y-4">
                        <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row items-center justify-between mb-6">
                            <div className="flex justify-center items-center gap-4 w-full">
                                <PiBookBookmarkFill className="text-[30px] text-blue-900" />
                                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                                    <div className="text-[16px] font-bold text-blue-900 line-clamp-1">
                                        {subjectName} - Week {selectedWeek}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {lessonNotes
                            ?.sort(
                                (a, b) => {
                                    const dateA = new Date(a.attributes.date_submitted)
                                    const dateB = new Date(b.attributes.date_submitted)
                                    return dateB.getTime() - dateA.getTime()
                                }
                            )
                            ?.map((note, i) => (
                                <LessonNoteCard
                                    key={i}
                                    note={note}
                                    setEditingId={setEditingId}
                                    onEditView={onEditView}
                                />
                            ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="flex flex-col items-center justify-center h-full py-16">
                        <div className="text-center ">
                            <div className="mb-4">
                                <HiPlus className="w-16 h-16 text-gray-400 mx-auto" />
                            </div>
                            <h3 className="text-xl font-medium text-gray-700">
                                Create Lesson Note
                            </h3>
                            <p className="text-gray-500 mt-2">
                                {`Click "Add Note" to create your
                                        first lesson note`}
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Lesson Note Modal */}
            <Dialog
                isOpen={isModalOpen}
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                className="px-0"
                onClose={handleCloseModal}
            >
                <div className="w-full max-w-2xl">
                    <h5 className="mb-4 text-lg font-bold line-clamp-1">
                        {subjectName?.toUpperCase()} - (Week{' '}
                        {selectedWeek?.toUpperCase()})
                    </h5>

                    <div className="space-y-[10px]">
                        {/* Note Topic */}
                        <div className="mb-[0px]">
                            <ModalLabel>Note Topic</ModalLabel>
                            <textarea
                                className="w-full p-3 border border-gray-300 text-black rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                rows={2}
                                placeholder="Enter the topic of the lesson note (100 characters max)"
                                value={lessonNoteData.topic}
                                maxLength={100}
                                onChange={(e) =>
                                    setLessonNoteData({
                                        ...lessonNoteData,
                                        topic: e.target.value,
                                    })
                                }
                            />
                        </div>

                        {/* Note Description */}
                        <div className="mb-[0px]">
                            <ModalLabel>Note Description</ModalLabel>
                            <textarea
                                className="w-full p-3 border border-gray-300 text-black rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                rows={6}
                                placeholder="Enter the description of the lesson note (300 characters max)"
                                value={lessonNoteData.description}
                                maxLength={300}
                                onChange={(e) =>
                                    setLessonNoteData({
                                        ...lessonNoteData,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </div>

                        {/* File Upload */}
                        <div className="mb-[0px] w-full">
                            <ModalLabel>Upload File</ModalLabel>
                            <CustomFileInput
                                accept=".pdf,.docx,.doc,.txt"
                                fileName={lessonNoteData.fileName}
                                loading={allLoading}
                                handleFileChange={handleFileChange}
                                handleReset={handleReset}
                            />
                        </div>

                        {/* Modal Actions */}
                        <div className="flex justify-end gap-3 pt-4 mt-[0px] border-t">
                            <Button variant="plain" onClick={handleCloseModal}>
                                CANCEL
                            </Button>
                            <Button
                                variant="solid"
                                disabled={
                                    !lessonNoteData.topic ||
                                    !lessonNoteData.description ||
                                    (!editingId && !lessonNoteData.file)
                                }
                                loading={
                                    isPendingLessonNote ||
                                    isPendingEditLessonNote
                                }
                                onClick={
                                    editingId ? handleEditNote : handleAddNote
                                }
                            >
                                {editingId ? 'UPDATE' : 'SUBMIT'}
                            </Button>
                        </div>
                    </div>
                </div>
            </Dialog>
        </>
    )
}

export default LessonNotes
