import { OptionType } from '@/@types/common'
import { Button, Dialog, Select, Tag } from '@/components/ui'
import classNames from '@/utils/classNames'
import React, { useRef, useState } from 'react'
import { IoMdAdd } from 'react-icons/io'
import {
    assessOptions,
    periodOptions,
    sessionOptions,
    termOptions,
} from '../util/constant'
import {
    ptsModalAtom,
    ptsValuesAtom,
    tagValuesAtom,
} from '../util/store'



interface ComputeHeaderProps {
    ptsModal: boolean
    setPtsModal: (value: boolean) => void
}

const BroadSheetHeader: React.FC<ComputeHeaderProps> = ({
    ptsModal,
    setPtsModal,
}) => {
    const periodOptions: OptionType[] = [
        { value: 'First Half / Mid Term', label: 'First Half / Mid Term' },
        { value: 'Second Half / Mid Term', label: 'Second Half / Mid Term' },
    ]
    const termOptions: OptionType[] = [
        { value: 'First Term', label: 'First Term' },
        { value: 'Second Term', label: 'Second Term' },
        { value: 'Third Term', label: 'Third Term' },
    ]
    const sessionOptions: OptionType[] = [
        { value: '2023/2024', label: '2023/2024' },
        { value: '2024/2025', label: '2024/2025' },
    ]

    const [ptsValues, setPtsValues] = useState({
        period: null as OptionType | null,
        term: null as OptionType | null,
        session: null as OptionType | null,
    })

    return (
        <div className="">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    <h3 className="mb-[5px]">Broadsheet</h3>
                    <div className="flex items-center gap-[10px] flex-wrap">
                        <div className="">
                            <Tag
                                prefix
                                prefixClass={classNames('bg-gray-300', {
                                    'bg-primary': ptsValues.period?.label,
                                })}
                            >
                                <p
                                    className={classNames('text-gray-400', {
                                        'text-primary': ptsValues.period?.label,
                                    })}
                                >
                                    {ptsValues.period?.label || 'Period'}
                                </p>
                            </Tag>
                        </div>
                        <div className="">
                            <Tag
                                prefix
                                prefixClass={classNames('bg-gray-300', {
                                    'bg-primary': ptsValues.term?.label,
                                })}
                            >
                                <p
                                    className={classNames('text-gray-400', {
                                        'text-primary': ptsValues.term?.label,
                                    })}
                                >
                                    {ptsValues.term?.label || 'Term'}
                                </p>
                            </Tag>
                        </div>
                        <div className="">
                            <Tag
                                prefix
                                prefixClass={classNames('bg-gray-300', {
                                    'bg-primary': ptsValues.session?.label,
                                })}
                            >
                                <p
                                    className={classNames('text-gray-400', {
                                        'text-primary':
                                            ptsValues.session?.label,
                                    })}
                                >
                                    {ptsValues.session?.label || 'Session'}
                                </p>
                            </Tag>
                        </div>
                    </div>
                </div>
                <div className="flex items-center">
                    <Button
                        size="md"
                        variant="default"
                        icon={<IoMdAdd />}
                        onClick={() => setPtsModal(true)}
                    >
                        Select
                    </Button>
                </div>
            </div>

            <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={ptsModal}
                onClose={() => setPtsModal(false)}
            >
                <h5 className="mb-4">Select Parameters</h5>
                <div className="pt-[20px] border-t pb-[20px]">
                    <div className="mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">Period</p>
                        <Select
                            placeholder="Select Period"
                            options={periodOptions}
                            value={ptsValues.period}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    period: value as OptionType,
                                })
                            }
                        />
                    </div>
                    <div className="mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">Term</p>
                        <Select
                            placeholder="Select Term"
                            options={termOptions}
                            value={ptsValues.term}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    term: value as OptionType,
                                })
                            }
                        />
                    </div>
                    <div>
                        <p className="text-[15px] mb-[10px] px-[5px]">
                            Session
                        </p>
                        <Select
                            placeholder="Select Session"
                            options={sessionOptions}
                            value={ptsValues.session}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    session: value as OptionType,
                                })
                            }
                        />
                    </div>
                </div>
                <div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => setPtsModal(false)}
                    >
                        Cancel
                    </Button>
                    <Button variant="solid">Continue</Button>
                </div>
            </Dialog>
        </div>
    )
}

export default BroadSheetHeader
