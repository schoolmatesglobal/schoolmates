import classNames from '@/utils/classNames'
import React from 'react'
import Title from './InvoiceTitle'
import Value from './InvoiceValue'

const Block = ({
    title,
    value,
    className,
    titleClassName,
    valueClassName,
    hasTwoTitleRows,
    hasTwoValueRows,
    titleWrap,
    valueWrap,
    children,
}: {
    title?: string
    value: string | number | undefined | null
    className?: string
    titleClassName?: string
    valueClassName?: string
    hasTwoTitleRows?: boolean
    hasTwoValueRows?: boolean
    titleWrap?: boolean
    valueWrap?: boolean
    children?: React.ReactNode
}) => {
    // const titleCount = title?.length
    return (
        <div
            className={classNames('w-full flex  flex-col bg-white', className)}
        >
            <Title
                text={title}
                className={titleClassName}
                hasTwoTitleRows={hasTwoTitleRows}
                titleWrap={titleWrap}
            >
                {children}
            </Title>
            <Value
                text={value}
                className={classNames('line-clamp-1', valueClassName)}
                hasTwoValueRows={hasTwoValueRows}
                valueWrap={valueWrap}
            />
        </div>
    )
}

export default Block
