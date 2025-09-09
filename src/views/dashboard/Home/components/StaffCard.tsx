import classNames from '@/utils/classNames'
import React from 'react'
import { NumericFormat } from 'react-number-format'

const StaffCard = ({
    title,
    value,
    Icon,
    className,
}: {
    title: string
    value: number
    Icon: React.ReactNode
    className?: string
}) => {
    return (
        <div
            className={classNames(
                'bg-gradient-to-br  rounded-xl py-4 px-4 lg:px-3 text-white flex items-center justify-between xl:flex-col xl:space-y-[10px]  shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]',
                className,
            )}
        >
            <div className="flex flex-col items-start xl:items-center">
                <p className="text-sm opacity-90 mb-1 line-clamp-1 text-center">{title} </p>
                <p className="text-2xl font-bold lg:text-center">
                    <NumericFormat
                        displayType="text"
                        value={Number(value) || 0}
                        thousandSeparator={true}
                    />
                </p>
            </div>
            <div className="flex items-center justify-between mb-3">
                <div className="p-2 bg-white/20 rounded-lg">{Icon}</div>
            </div>
        </div>
    )
}

export default StaffCard
