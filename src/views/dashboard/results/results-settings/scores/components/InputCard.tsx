import { Input, InputGroup, Skeleton } from '@/components/ui'
import React from 'react'

const InputCard = ({
    title,
    subtitle,
    value,
    onChange = () => {},
    disabled,
    loading,
}: {
    title?: string
    subtitle?: string
    value: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    disabled?: boolean
    loading?: boolean
}) => {
    const { Addon } = InputGroup
    return (
        <>
            {!loading && (
                <div className="flex flex-col items-start space-y-3 w-full">
                    {title && <h5 className="text-start w-full">{title}</h5>}
                    <div className="flex w-full border">
                        <Addon className="w-[130px] rounded-none flex justify-center whitespace-nowrap">
                            {subtitle}
                        </Addon>
                        <Input
                            type="text"
                            placeholder={subtitle}
                            className="w-full rounded-none"
                            value={value}
                            disabled={disabled}
                            onChange={onChange}
                        />
                    </div>
                </div>
            )}
            {loading && (
                <Skeleton
                    width={'100%'}
                    height={50}
                    className="rounded-[10px]"
                    animation={true}
                />
            )}
        </>
    )
}

export default InputCard
