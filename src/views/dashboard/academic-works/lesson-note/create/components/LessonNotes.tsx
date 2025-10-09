import React from 'react'
import {
    editingQuestionIdAtom,
    isEditModeAtom,
    isModalOpenAtom,
    isPreviewModeAtom,
    lessonNoteDataAtom,
    questionDataAtom,
} from '../util/store'
import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Input, Spinner, Switcher } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { useHome } from '../../../../Home/util/useHome'
import { useCreate } from '../util/useCreate'
import ModalLabel from './ModalLabel'
import { HiPlus } from 'react-icons/hi'
import CustomFileInput from '@/components/shared/CustomFileInput'
import { useDesignation } from '@/utils/useDesignation'

interface Props {
    selectedWeek: string
    selectedSubject: string
    selectedSession: string
    selectedTerm: string
    weekOptions: { value: string; label: string }[]
    triggerAdd?: boolean
    onTriggerReset?: () => void
    subjects: { value?: string; label?: string }[]
}

const LessonNotes = ({
    selectedWeek,
    selectedSession,
    selectedTerm,
    selectedSubject,
    weekOptions,
    triggerAdd,
    onTriggerReset,
    subjects,
}: Props) => {
    const {
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
    } = useHome()

    const { user } = useDesignation()

    const {
        addLessonNote: {
            mutate: addLessonNote,
            isPending: isPendingLessonNote,
        },
        editLessonNote: {
            mutate: editLessonNote,
            isPending: isPendingEditLessonNote,
        },
        deleteLessonNote: {
            mutate: deleteLessonNote,
            isPending: isPendingDeleteLessonNote,
        },

        approveLessonNote: {
            mutate: approveLessonNote,
            isPending: isPendingApproveLessonNote,
        },
    } = useCreate()

    const [isModalOpen, setIsModalOpen] = useAtom(isModalOpenAtom)
    const [isPreviewMode, setIsPreviewMode] = useAtom(isPreviewModeAtom)
    const [lessonNoteData, setLessonNoteData] = useAtom(lessonNoteDataAtom)
    const [isEditMode, setIsEditMode] = useAtom(isEditModeAtom)
    const [editingQuestionId, setEditingQuestionId] = useAtom(
        editingQuestionIdAtom,
    )

    const [isPublished, setIsPublished] = useState(false)
    const [questionStatus, setQuestionStatus] = useState('unpublished')

    const allLoading = false

    const handleCloseModal = () => {
        setIsModalOpen(false)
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
            if (selectedFile.size > 1024 * 1024) {
                toastUtil(
                    'Error',
                    'File size must be less than 1MB.',
                    'warning',
                )
                setLessonNoteData({
                    ...lessonNoteData,
                    file: null,
                    fileName: '',
                    base64String: '',
                    error: 'File size must be less than 1MB.',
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
                    setLessonNoteData({
                        topic: '',
                        description: '',
                        file: null,
                        fileName: '',
                        base64String: '',
                        error: '',
                    })
                    setIsModalOpen(false)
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
    })

    return (
        <>
            {/* Lesson note content */}
            <div className=""></div>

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
                                placeholder="Enter the topic of the lesson note"
                                value={lessonNoteData.topic}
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
                                placeholder="Enter the description of the lesson note"
                                value={lessonNoteData.description}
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
                                    !lessonNoteData.file
                                }
                                loading={isPendingLessonNote}
                                onClick={handleAddNote}
                            >
                                SUBMIT
                            </Button>
                        </div>
                    </div>
                </div>
            </Dialog>
        </>
    )
}

export default LessonNotes
