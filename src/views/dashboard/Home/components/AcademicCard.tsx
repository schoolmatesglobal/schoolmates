import classNames from '@/utils/classNames'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const AcademicCard = ({
    title,
    Icon,
    className,
    link,
    onClick,
}: {
    title: string
    Icon: React.ReactNode
    className?: string
    link?: string
    onClick?: () => void
}) => {
    const navigate = useNavigate()

    return (
        <>
            <div
                className={classNames(
                    'bg-gradient-to-br cursor-pointer rounded-xl py-6 px-4 lg:px-3  text-white flex items-center justify-between xl:flex-col xl:space-y-[10px]  shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]',
                    className,
                )}
                onClick={() => {
                    if (link) {
                        navigate(link)
                    }
                    if (onClick) {
                        onClick()
                    }
                }}
            >
                <div className="flex items-center justify-between mb-1">
                    <div className="p-2 bg-white/20 rounded-lg">{Icon}</div>
                </div>
                <div className="flex flex-col items-start xl:items-center">
                    <p className="text-[15px] md:text-[16px] opacity-90 mb-1 line-clamp-1 text-center">
                        {title}{' '}
                    </p>
                </div>
            </div>
        </>
    )
}

export default AcademicCard
