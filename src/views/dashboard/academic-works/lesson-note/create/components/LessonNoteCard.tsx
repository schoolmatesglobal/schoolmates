import { ConfirmDialog } from '@/components/shared'
import { Button, Skeleton } from '@/components/ui'
import { LessonNoteData } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { Dispatch, SetStateAction, useState } from 'react'
import { HiPencil, HiTrash } from 'react-icons/hi'
import { LuBookOpenText } from 'react-icons/lu'
import { lessonNoteDataAtom } from '../util/store'
import { useCreate } from '../util/useCreate'

// import { GetLessonNoteData } from '@/types/lesson-note'

interface Props {
    note: LessonNoteData
    onEditView: () => void
    setEditingId: Dispatch<SetStateAction<string>>
}

const LessonNoteCard = ({ note, onEditView, setEditingId }: Props) => {
    // Determine file type for button text
    const fileName = note.attributes.file_name
    const fileExtension = fileName?.split('.').pop()?.toLowerCase()
    const isPdf = fileExtension === 'pdf'
    const buttonText = isPdf ? 'View' : 'Download'

    const {
        getLessonNoteByClass: { refetch, isLoading: isLoadingNotes },
        deleteLessonNote: {
            mutate: deleteLessonNote,
            isPending: isPendingDeleteLessonNote,
        },

        // approveLessonNote: {
        //     mutate: approveLessonNote,
        //     isPending: isPendingApproveLessonNote,
        // },
    } = useCreate()

    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

    const [lessonNoteData, setLessonNoteData] = useAtom(lessonNoteDataAtom)
    // const setEditingId = useSetAtom(editingIdAtom)

    const handleViewDocument = async () => {
        const fileUrl = note.attributes.file
        const fileName = note.attributes.file_name

        if (!fileUrl) {
            toastUtil('Error', 'No document available to view', 'warning')
            return
        }

        // Determine file extension
        const fileExtension = fileName?.split('.').pop()?.toLowerCase()
        const isPdf = fileExtension === 'pdf'

        // Check if it's a base64 string or URL
        if (fileUrl.startsWith('data:')) {
            // It's a base64 string, create blob
            const byteCharacters = atob(fileUrl.split(',')[1])
            const byteNumbers = new Array(byteCharacters.length)
            for (let i = 0; i < byteCharacters.length; i++) {
                byteNumbers[i] = byteCharacters.charCodeAt(i)
            }
            const byteArray = new Uint8Array(byteNumbers)

            // Determine MIME type based on file extension
            let mimeType = 'application/octet-stream'

            if (fileExtension === 'pdf') {
                mimeType = 'application/pdf'
            } else if (fileExtension === 'doc') {
                mimeType = 'application/msword'
            } else if (fileExtension === 'docx') {
                mimeType =
                    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
            }

            const blob = new Blob([byteArray], { type: mimeType })
            const blobUrl = URL.createObjectURL(blob)

            if (isPdf) {
                // Open PDF in new tab
                const newWindow = window.open(blobUrl, '_blank')
                if (!newWindow) {
                    toastUtil(
                        'Error',
                        'Please allow popups to view the PDF',
                        'warning',
                    )
                }
            } else {
                // Download DOC/DOCX files
                const teacherName =
                    note.attributes.submitted_by?.replace(/\s+/g, '_') ||
                    'Teacher'
                const downloadFileName = `week_${note?.attributes?.week}_${teacherName}_${fileName || 'document'}`

                // Create a temporary link element
                const link = document.createElement('a')
                link.href = blobUrl
                link.download = downloadFileName
                link.style.display = 'none'

                // Add to DOM, click, and remove
                document.body.appendChild(link)
                link.click()

                // Clean up immediately
                document.body.removeChild(link)
            }

            // Clean up the blob URL after a delay
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
        } else {
            // It's a regular URL
            if (isPdf) {
                // Open PDF in new tab
                const newWindow = window.open(fileUrl, '_blank')
                if (!newWindow) {
                    toastUtil(
                        'Error',
                        'Please allow popups to view the PDF',
                        'warning',
                    )
                }
            } else {
                // Download DOC/DOCX files
                const teacherName =
                    note.attributes.submitted_by?.replace(/\s+/g, '_') ||
                    'Teacher'
                const downloadFileName = `week_${note?.attributes?.week}_${teacherName}_${fileName || 'document'}`

                // For URL files, we need to fetch and create blob to control filename
                try {
                    const response = await fetch(fileUrl)
                    const blob = await response.blob()
                    const blobUrl = URL.createObjectURL(blob)

                    const link = document.createElement('a')
                    link.href = blobUrl
                    link.download = downloadFileName
                    link.style.display = 'none'

                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)

                    // Clean up blob URL
                    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000)
                } catch (error) {
                    // Fallback to direct link if fetch fails
                    const link = document.createElement('a')
                    link.href = fileUrl
                    link.download = downloadFileName
                    link.target = '_blank'
                    link.style.display = 'none'

                    document.body.appendChild(link)
                    link.click()
                    document.body.removeChild(link)
                    console.log(error)
                }
            }
        }
    }

    const handleEditView = () => {
        setEditingId(note.id)
        setLessonNoteData({
            ...lessonNoteData,
            topic: note.attributes.topic,
            description: note.attributes.description,
            fileName: note.attributes.file_name,
        })
        onEditView()
    }

    const handleDelete = () => {
        setShowDeleteConfirm(true)
    }

    const confirmDelete = () => {
        deleteLessonNote(note.id, {
            onSuccess: () => {
                refetch()
                toastUtil(
                    'Success',
                    'Lesson note deleted successfully!',
                    'success',
                )
                setShowDeleteConfirm(false)
            },
            onError: (error) => {
                toastUtil('Error', error?.message, 'danger')
            },
        })
    }

    const cancelDelete = () => {
        setShowDeleteConfirm(false)
    }

    return (
        <>
            <div className="w-full mb-4 px-[10px] py-[10px] md:p-4 shadow-sm hover:shadow-lg duration-300 border-[2px] rounded-[20px] ">
                <div className="space-y-2 mb-4">
                    <CardRow
                        title="Date Submitted"
                        subtitle={note?.attributes?.date_submitted}
                    />
                    <CardRow title="Topic" subtitle={note?.attributes?.topic} />
                    <CardRow
                        title="Description"
                        subtitle={note?.attributes?.description}
                    />
                    <CardRow
                        title="File Name"
                        subtitle={note?.attributes?.file_name}
                        subClassName="line-clamp-2"
                    />
                </div>

                <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:justify-between md:items-center">
                    <div className="px-2 flex flex-col md:flex-row md:items-center gap-2 ">
                        <>
                            {isLoadingNotes ? (
                                <Skeleton
                                    width={100}
                                    height={28}
                                    className="rounded-[10px]"
                                />
                            ) : (
                                <span
                                    className={`text-[12px] py-1 px-2 rounded ${
                                        note.attributes.status === 'approved'
                                            ? 'text-green-600 bg-green-600/20'
                                            : 'text-red-600 bg-red-600/20'
                                    }`}
                                >
                                    {toSentenceCase(note.attributes.status)}
                                </span>
                            )}
                        </>
                        {note.attributes.date_approved && (
                            <span className="text-sm text-gray-400 hidden md:inline">
                                •
                            </span>
                        )}
                        <span className="text-[12px]  ">
                            {note.attributes.date_approved}
                        </span>
                    </div>

                    <div className="flex items-center justify-between md:space-x-[20px] px-2">
                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                // variant="twoTone"
                                color="blue-600"
                                icon={<LuBookOpenText />}
                                // disabled={moveLoading}
                                onClick={handleViewDocument}
                            >
                                <span className="hidden md:inline">
                                    {buttonText}
                                </span>
                            </Button>
                            <Button
                                size="sm"
                                // variant="twoTone"
                                color="blue-600"
                                icon={<HiPencil />}
                                // disabled={moveLoading}
                                onClick={handleEditView}
                            >
                                <span className="hidden md:inline">Edit</span>
                            </Button>
                            <Button
                                size="sm"
                                // variant="twoTone"
                                color="red-600"
                                icon={<HiTrash />}
                                // disabled={moveLoading}
                                onClick={handleDelete}
                            >
                                <span className="hidden md:inline">Delete</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showDeleteConfirm}
                type="danger"
                title="Confirm Delete"
                confirmButtonProps={{
                    loading: isPendingDeleteLessonNote,
                }}
                onClose={cancelDelete}
                onRequestClose={cancelDelete}
                onCancel={cancelDelete}
                onConfirm={confirmDelete}
            >
                <p>
                    Are you sure you want to delete this note? This action
                    cannot be undone.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default LessonNoteCard

const CardRow = ({
    title,
    subtitle,
    subClassName,
}: {
    title: string
    subtitle: string
    subClassName?: string
}) => {
    return (
        <div className="grid grid-cols-12 w-full bg-gray-50 rounded gap-y-2 gap-x-2 p-2">
            <div className="col-span-12 md:col-span-2 flex items-center gap-3 p-2 rounded bg-blue-500/10 font-bold text-gray-700 max-h-[40px] whitespace-nowrap">
                {title}
            </div>
            <div
                className={classNames(
                    'col-span-10 md:col-span-10 gap-3 p-2  line-clamp-4',
                    subClassName,
                )}
            >
                {subtitle}
            </div>
        </div>
    )
}
