import classNames from '@/utils/classNames'
import React from 'react'
import { NumericFormat } from 'react-number-format'

const FinancialCard = ({
    title,
    description,
    value,
    Icon,
    className,
}: {
    title: string
    description: string
    value: number
    Icon: React.ReactNode
    className?: string
}) => {
    return (
        <div
            className={classNames(
                'flex items-center justify-between p-4 bg-gradient-to-r rounded-lg border transition-all duration-300 hover:shadow-lg hover:scale-[1.02]',
                className,
            )}
        >
            <div className="flex items-center gap-3">
                <div className="hidden  md:flex items-center justify-center h-10 w-10 rounded-lg text-white">
                    {Icon}
                </div>
                <div>
                    <p className="text-[15px] font-bold">{title}</p>
                    <p className="text-xs opacity-80">{description}</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-lg font-bold">
                    ₦
                    <NumericFormat
                        displayType="text"
                        value={value || 0}
                        thousandSeparator={true}
                    />
                </p>
            </div>
        </div>
    )
}

export default FinancialCard
