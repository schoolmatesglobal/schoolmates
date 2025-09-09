import React from 'react'

const InfoItem = ({
    title,
    value,
    Icon,
}: {
    title: string
    value: string
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
}) => {
    return (
        <div className="flex group items-center gap-3 md:px-2 pb-[10px] bg-white border-b ">
            {Icon && (
                <Icon className="text-[30px] text-blue-900 flex-shrink-0 group-hover:scale-[0.8] duration-300" />
            )}
            <div className="min-w-0 flex-1">
                <p className="text-[13px] md:text-[14px] font-medium text-gray-600 ">
                    {title}
                </p>
                <p className="text-[14px] md:text-[15px] font-semibold text-gray-900 dark:text-white truncate">
                    {value}
                </p>
            </div>
        </div>
    )
}

export default InfoItem
