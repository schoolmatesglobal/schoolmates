import classNames from '@/utils/classNames'
import React from 'react'

const Heading = ({
    text,
    className,
    children,
}: {
    text?: string
    className?: string
    children?: React.ReactNode
}) => {
    return (
        <h5
            className={classNames(
                ' text-black uppercase font-extrabold',
                className,
            )}
        >
            {text ? text : children}
        </h5>
    )
}

export default Heading
