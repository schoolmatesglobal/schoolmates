import classNames from '@/utils/classNames'
import React from 'react'

const Title = ({
    text,
    className,
    titleWrap = true,
    hasTwoTitleRows,
    children,
}: {
    text?: string | number | undefined | null | React.ReactNode
    className?: string
    titleWrap?: boolean
    hasTwoTitleRows?: boolean
    children?: React.ReactNode
}) => {
    return (
        <div
            className={classNames(
                'font-bold text-[14px] whitespace-nowrap text-center text-green-700 border-[0.5px] border-black  flex items-center justify-center py-1 px-[5px]',
                className,
                {
                    'whitespace-pre-wrap': titleWrap,
                    'h-[82px]': hasTwoTitleRows,
                    'py-0': !text,
                },
            )}
        >
            {children ? children : text}
        </div>
    )
}

export default Title
