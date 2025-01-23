import { Button, Dialog, Select, Tag } from '@/components/ui'
import classNames from '@/utils/classNames'
import React from 'react'
import { IoMdAdd } from 'react-icons/io'
import {
    OptionState,
    periodOptions,
    sessionOptions,
    termOptions,
} from '../util/constant'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'

// Define the shape of OptionType explicitly

interface ComputeHeaderProps {
    ptsModal: boolean
    setPtsModal: (value: boolean) => void
    ptsValues: OptionState
    setPtsValues: (value: OptionState) => void
    tagValues: OptionState
    setTagValues: (value: OptionState) => void
}

const ComputeHeader: React.FC<ComputeHeaderProps> = ({
    ptsModal,
    setPtsModal,
    ptsValues,
    setPtsValues,
    tagValues,
    setTagValues,
}) => {
    const user = useSessionUser((state) => state.user)

    console.log({ user })

    return (
        <div className="">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    <h3 className="mb-[5px]">Compute Result</h3>
                    <div className="flex items-center gap-[10px] flex-wrap">
                        <TagComp
                            value={toSentenceCase(user?.campus)}
                            type="Campus"
                        />
                        <TagComp
                            value={toSentenceCase(user?.class)}
                            type="Class"
                        />
                        <TagComp
                            value={tagValues.session?.label}
                            type="Session"
                        />
                        <TagComp value={tagValues.term?.label} type="Term" />
                        <TagComp
                            value={tagValues.period?.label}
                            type="Period"
                        />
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
                            // ref={periodRef}
                            isSearchable={false}
                            placeholder="Select Period"
                            options={periodOptions}
                            value={ptsValues.period}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    period: value,
                                })
                            }
                        />
                    </div>
                    <div className="mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">Term</p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Term"
                            options={termOptions}
                            value={ptsValues.term}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    term: value,
                                })
                            }
                        />
                    </div>
                    <div>
                        <p className="text-[15px] mb-[10px] px-[5px]">
                            Session
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Session"
                            options={sessionOptions}
                            value={ptsValues.session}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    session: value,
                                })
                            }
                        />
                    </div>
                </div>
                <div className="text-right mt-6">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => {
                            setPtsModal(false)
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="solid"
                        disabled={
                            ptsValues?.period === null ||
                            ptsValues?.term === null ||
                            ptsValues?.session === null
                        }
                        onClick={() => {
                            setTagValues({
                                period: ptsValues?.period,
                                term: ptsValues?.term,
                                session: ptsValues?.session,
                            })
                            setPtsModal(false)
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Dialog>
        </div>
    )
}

const TagComp = ({
    value,
    type,
}: {
    value: string
    type: 'Period' | 'Term' | 'Session' | 'Campus' | 'Class'
}) => {
    return (
        <div className="">
            <Tag
                prefix
                prefixClass={classNames('bg-gray-300', {
                    'bg-primary': value,
                })}
                className={classNames('', {
                    'bg-primary-subtle': value,
                })}
            >
                <p
                    className={classNames('text-gray-400', {
                        'text-primary': value,
                    })}
                >
                    {value || type}
                </p>
            </Tag>
        </div>
    )
}

export default ComputeHeader
