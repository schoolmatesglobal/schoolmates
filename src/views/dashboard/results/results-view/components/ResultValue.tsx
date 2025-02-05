import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import React from 'react'

const Value = ({
    text,
    className,
    valueWrap = true,
    hasTwoValueRows,
    isLoading,
}: {
    text: string | number | undefined | null
    className?: string
    valueWrap?: boolean
    hasTwoValueRows?: boolean
}) => {
    return (
        <p
            className={classNames(
                ' text-black border-[0.5px] text-[13px] text-center whitespace-nowrap  border-black  flex justify-center h-full py-1 px-[5px] font-semibold',
                className,
                {
                    'whitespace-pre-wrap': valueWrap,
                    'h-[82px]': hasTwoValueRows,
                },
            )}
        >
            {typeof text === 'string' ? toSentenceCase(text) : text}
        </p>
    )
}

export default Value
