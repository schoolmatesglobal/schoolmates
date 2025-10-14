import Dialog from '@/components/ui/Dialog'
import type { DialogProps } from '@/components/ui/Dialog'
import type { AnnouncementItem } from '@/services/api-types'
import { Button, ButtonProps } from '../ui'
import { ReactNode } from 'react'

interface AnnouncementDialogProps extends Pick<DialogProps, 'isOpen'> {
    announcement: AnnouncementItem
    onClose?: () => void
    onConfirm?: () => void
    cancelButtonProps?: ButtonProps
    confirmButtonProps?: ButtonProps
    closeText?: ReactNode | string
    // confirmText?: ReactNode | string
}

const AnnouncementDialog = (props: AnnouncementDialogProps) => {
    const {
        announcement,
        isOpen,
        onClose,
        onConfirm,
        closeText = 'Cancel',
        // confirmText = 'Confirm',
        confirmButtonProps,
        cancelButtonProps,
        ...rest
    } = props

    const isMedium = announcement.priority === 'medium'
    const isHigh = announcement.priority === 'high'
    const isActive = announcement.status === 'active'

    const handleClose = () => {
        onClose?.()
    }

    // const handleConfirm = () => {
    //     onConfirm?.()
    // }

    if (!isActive) return null

    return (
        <Dialog
            isOpen={isOpen}
            contentClassName="pb-0 px-0"
            closable={false}
            // closable={isMedium}
            shouldCloseOnEsc={false}
            shouldCloseOnOverlayClick={false}
            onClose={isMedium ? () => handleClose() : undefined}
            onRequestClose={isMedium ? () => handleClose() : undefined}
            {...rest}
        >
            <div className="px-6 pb-6 pt-0">
                <div className=" px-4 md:px-5  flex items-center justify-center border-b pb-[10px] mb-[20px]">
                    <img
                        src="/img/others/bell.png"
                        className="h-[20px] md:h-[20px] w-fit object-contain"
                    />
                    <h5 className=" hidden ml-[5px] md:inline text-[16px] md:text-[18px] font-bold uppercase">
                        Update
                    </h5>
                </div>

                {announcement.title && (
                    <h5 className="mb-2 text-[16px]/[18px] text-center">
                        {announcement.title}
                    </h5>
                )}
                <p className="whitespace-pre-line text-sm max-h-[200px] overflow-y-auto">
                    {announcement.description}
                </p>
                {isHigh && (
                    <p className="mt-4 text-xs text-amber-600 italic">
                        <b>NB:</b> This is a high priority notice and cannot be
                        closed.
                    </p>
                )}
                {/* {isHigh && (
                    <p className="mt-4 text-xs text-amber-600 italic">
                        This is a high priority notice and cannot be closed.
                    </p>
                )} */}
            </div>

            <div className="px-6 py-3 bg-gray-100 dark:bg-gray-700 rounded-bl-2xl rounded-br-2xl">
                <div className="flex justify-end items-center gap-2">
                    {!isHigh && (
                        <Button
                            size="sm"
                            onClick={handleClose}
                            {...cancelButtonProps}
                        >
                            {closeText}
                        </Button>
                    )}
                    <Button
                        size="sm"
                        variant="solid"
                        onClick={() => {
                            window.open('https://wa.me/2347033430934', '_blank')
                            onConfirm?.()
                        }}
                        {...confirmButtonProps}
                    >
                        Contact Admin
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}

export default AnnouncementDialog
