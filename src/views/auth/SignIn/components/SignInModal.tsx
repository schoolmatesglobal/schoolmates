import { Dialog } from '@/components/ui'
import React from 'react'

type Props = {
    shouldCloseOnOverlayClick?: boolean
    shouldCloseOnEsc?: boolean
    isOpen: boolean
    onClose: (value: boolean) => void
}

const SignInModal = ({
    shouldCloseOnOverlayClick,
    shouldCloseOnEsc,
    isOpen,
    onClose,
}: Props) => {
    return (
        <Dialog
            shouldCloseOnOverlayClick={shouldCloseOnOverlayClick}
            shouldCloseOnEsc={shouldCloseOnEsc}
            isOpen={isOpen}
            onClose={() => onClose(false)}
        >
            <h5 className="mb-4">Select Parameters</h5>
        </Dialog>
    )
}

export default SignInModal
