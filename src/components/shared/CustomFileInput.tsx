import React, { useRef } from 'react'
import { Button, Spinner } from '../ui'
import { IoIosCloseCircle } from 'react-icons/io'
import { trimText } from '@/utils/logics'

type Props = {
    handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    fileName: string
    setFileName?: (fileName: string) => void
    handleReset: () => void
    error?: string
    loading?: boolean
    type?: 'file' | 'image'
    accept?: string
}

const CustomFileInput = ({
    handleFileChange,
    fileName,
    setFileName,
    handleReset,
    // error,
    loading,
    type = 'file',
    accept = '.pdf',
}: Props) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null)

    const handleButtonClick = () => {
        fileInputRef?.current?.click()
    }

    return (
        <div>
            <div className="flex flex-col space-y-[10px]">
                <div className="flex items-center space-x-[10px]">
                    <div className="flex flex-[1] items-center space-x-[10px]">
                        <Button
                            className="h-[45px] w-[80px] flex justify-center items-center"
                            onClick={handleButtonClick}
                        >
                            {fileName ? 'Update' : 'Choose'}
                        </Button>
                        <p className="hidden md:flex whitespace-nowrap line-clamp-1">
                            {fileName
                                ? trimText(fileName, 30)
                                : 'No file selected'}
                        </p>
                        <p className="md:hidden whitespace-nowrap line-clamp-1">
                            {fileName
                                ? trimText(fileName, 15)
                                : 'No file selected'}
                        </p>
                        <input
                            ref={fileInputRef}
                            id="fileInput"
                            type={type}
                            accept={accept}
                            // accept='.doc,.docx,.pdf'
                            className="hidden"
                            onChange={handleFileChange}
                        />
                    </div>

                    {!loading && (
                        <IoIosCloseCircle
                            className="text-[30px] cursor-pointer"
                            onClick={() => {
                                handleReset()
                                if (setFileName) {
                                    setFileName('')
                                }
                            }}
                        />
                    )}
                    {loading && <Spinner size={30} />}
                </div>

                <p className="text-[12px] md:text-[13px] px-[5px]">
                    NB: PDF, Doc file with max size of 1MB
                </p>
            </div>
        </div>
    )
}

export default CustomFileInput
