import { Button } from '@/components/ui'
import React from 'react'
import { IoPrintOutline } from 'react-icons/io5'

interface Props {
    subjectsLoading: boolean
    handlePrint: () => void
}

const Header: React.FC<Props> = ({ subjectsLoading, handlePrint }) => {
    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<IoPrintOutline />}
                        onClick={() => handlePrint()}
                    >
                        Print
                    </Button>
                    
                </div>
                
            </div>
        </div>
    )
}

export default Header
