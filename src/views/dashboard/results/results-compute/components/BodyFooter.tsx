import { Button, Dialog, Notification, toast } from '@/components/ui'
import { notificationOptions } from '@/config'
import { useState } from 'react'

const BodyFooter = () => {
    const [openModal, setOpenModal] = useState(false)
    return (
        <div className="w-full flex justify-end">
            <div className="flex items-center gap-2 pt-0 pb-10">
                <Button
                    // variant="outline"
                    onClick={() => {
                        setOpenModal(true)
                    }}
                >
                    Clear All
                </Button>
                <Button
                    variant="solid"
                    onClick={() => {
                        toast.push(
                            <Notification
                                customIcon
                                closable
                                title="Computed"
                                type="warning"
                            >
                                <p className="text-[14px] text-white/80">
                                    Result computed successfully
                                </p>
                            </Notification>,
                            notificationOptions,
                        )
                    }}
                >
                    Compute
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
                        Clear All Inputs
                    </h5>

                    <img src="/img/others/warning2.png" alt="warning_image" className='w-[100px] h-[100px]'/>
                    <p className="text-[18px] mb-8 px-[5px] mt-2">Are you sure?</p>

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
                            onClick={() => {
                                // setOpenModal(true)
                            }}
                        >
                            Yes, Clear All
                        </Button>
                    </div>
                </div>
            </Dialog>
        </div>
    )
}

export default BodyFooter
