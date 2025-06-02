import React, { useState } from 'react'
// import OutsideClickDetector from "./useOutsideClick";
// import { classNames } from "@/lib/utils";
import { MdKeyboardArrowDown } from 'react-icons/md'
import classNames from '../utils/classNames'
import OutsideClickDetector from './useOutsideClick'
import { OptionType } from '@/@types/common'
// import OutsideClickDetector from '@components/useOutsideClick';
// import classNames from '@utils/classNames';

// Define interfaces for the component props
// interface Option {
//     value: string
//     label: string
// }

interface MySelectProps {
    value?: string
    setValue?: (value: string) => void
    options?: OptionType[]
    defaultValue?: OptionType
    icon?: React.ReactNode
    selectClassName?: string
    dropDownClassName?: string
    dropDownContainerClassName?: string
    label?: string
    labelClassName?: string
    placeholder?: string
    textClassName?: string
    placeholderClassName?: string
    dropTextClassName?: string
    hasIcon?: boolean
    iconClassName?: string
    onSelect?: () => void
}

const MySelect: React.FC<MySelectProps> = ({
    value,
    setValue = () => {
        console.log('SetValue prop is missing')
    },
    options = [
        {
            value: 'Select',
            label: 'Select',
        },
    ],
    defaultValue,
    icon,
    selectClassName,
    dropDownClassName,
    dropDownContainerClassName,
    label,
    labelClassName,
    placeholder,
    textClassName,
    dropTextClassName,
    placeholderClassName,
    hasIcon,
    iconClassName,
    onSelect = () => {},
}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [isActive, setIsActive] = useState<boolean>(false)

    const toggleDropdown = () => {
        setIsOpen(!isOpen)
    }

    const closeDropdown = () => {
        setIsOpen(false)
        setIsActive(false)
    }

    return (
        <div className="flex flex-col">
            {label && (
                <p
                    className={classNames(
                        'text-[16px]/[19.52px] mb-[5px] font-semibold',
                        labelClassName,
                    )}
                >
                    {label}
                </p>
            )}
            <OutsideClickDetector onOutsideClick={closeDropdown}>
                <div className="relative">
                    <div
                        className={classNames(
                            'appearance-none border-[1px] bg-base-100 border-[#CED0DA] h-[45px] w-[300px] text-[13px] px-[20px] rounded-[15px] focus:outline-none flex items-center justify-between cursor-pointer',
                            selectClassName,
                            isActive && 'border-[2.5px] border-brand',
                        )}
                        onClick={() => {
                            toggleDropdown()
                            setIsActive(true)
                        }}
                    >
                        <div className="flex items-center">
                            <p
                                className={classNames(
                                    `text-[16px] text-[#414042] select-none`,
                                    textClassName,
                                )}
                            >
                                {value || defaultValue?.value}
                            </p>
                            {!value && !defaultValue?.value && (
                                <p
                                    className={classNames(
                                        `select-none text-gray-300/50 text-[16px]`,
                                        placeholderClassName,
                                    )}
                                >
                                    {placeholder}
                                </p>
                            )}
                        </div>
                        {hasIcon && (
                            <div
                                className={`${
                                    isOpen ? 'rotate-[180deg]' : 'rotate-0'
                                } duration-300`}
                            >
                                <MdKeyboardArrowDown
                                    className={classNames(
                                        'h-fit w-[30px] text-white',
                                        iconClassName,
                                    )}
                                />
                            </div>
                        )}
                    </div>
                    <div
                        className={classNames(
                            `z-[9] absolute shadow-md duration-300 max-h-[300px] overflow-hidden overflow-y-auto scrollbar-hide scrollbar-thumb-[#F4F4F4] scrollbar-track-[#d8d8d8] top-[50px] bg-white border-[1px] border-[#CED0DA] rounded-[15px] w-full`,
                            isOpen ? 'block' : 'hidden',

                            dropDownContainerClassName,
                        )}
                    >
                        {options?.map((op) => (
                            <div
                                key={op.value}
                                className={classNames(
                                    `h-[40px] w-[300px] pl-[16px] pr-[13px] py-2 flex items-center justify-between cursor-pointer text-[16px]`,
                                    value === op.value
                                        ? 'bg-[#e6e6e6]'
                                        : 'bg-white',
                                    'hover:bg-[#F4F4F4]',
                                    dropDownClassName,
                                )}
                                onClick={() => {
                                    setValue(op.value)
                                    onSelect()
                                    toggleDropdown()
                                }}
                            >
                                <p className=" text-[#414042] select-none whitespace-nowrap">
                                    {op.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </OutsideClickDetector>
        </div>
    )
}

export default MySelect
