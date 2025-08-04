import { Button } from '@/components/ui'
import React from 'react'
// import { HiDownload } from 'react-icons/hi'
import { HiDownload, HiPrinter } from 'react-icons/hi'

interface Props {
    subjectsLoading: boolean
    handlePrint: () => void
    handlePrintPDF: () => void
    loading?: boolean
}

const Header: React.FC<Props> = ({ handlePrint, handlePrintPDF, loading = false }) => {
    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiDownload />}
                        loading={loading}
                        onClick={() => handlePrint()}
                    >
                        Save
                    </Button>
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiPrinter />}
                        loading={loading}
                        onClick={() => handlePrintPDF()}
                    >
                        Print
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Header
