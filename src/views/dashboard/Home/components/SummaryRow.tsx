import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import React from 'react'

const SummaryRow = ({
    title,
    value,
    className,
}: {
    title?: string
    value?: string
    className?: string
}) => {
    return (
        <div className={classNames('mb-[10px] border-b', className)}>
            <p
                className={classNames('mb-[0px] text-[14px]', {
                    'text-white': !title,
                })}
            >
                {title ? title : 'title'}
            </p>
            <p
                className={classNames(
                    'mb-[0px] text-[14px] w-full text-black font-semibold whitespace-nowrap line-clamp-1',
                    {
                        'text-white': !value,
                    },
                )}
            >
                {value ? toSentenceCase(value) : 'value'}
            </p>
            {/* <p className="mb-[0px] text-[18px] text-black font-semibold">
                {value}
            </p> */}
        </div>
    )
}

export default SummaryRow
