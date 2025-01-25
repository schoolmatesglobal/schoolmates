import { Switcher } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import type { ReactNode } from 'react'
import React from 'react'
import { RiMoonClearLine, RiSunLine } from 'react-icons/ri'
import { BiLockOpen, BiLock } from 'react-icons/bi'
import { OptionState } from '../util/constant'
import { TagComp } from './TagComp'
import { studentQueryType } from '../util/hook'
import { GetStudentByClassD } from '@/services/api-types'

// Define the shape of OptionType explicitly

interface ComputeHeaderProps {
    ptsModal: boolean
    setPtsModal: (value: boolean) => void
    ptsValues: OptionState
    setPtsValues: (value: OptionState) => void
    tagValues: OptionState
    setTagValues: (value: OptionState) => void
    selectedStudent: GetStudentByClassD | null
}

const BodyHeader: React.FC<ComputeHeaderProps> = ({
    ptsModal,
    setPtsModal,
    ptsValues,
    setPtsValues,
    tagValues,
    setTagValues,
    selectedStudent,
}) => {
    const user = useSessionUser((state) => state.user)

    const classN = user?.class_assigned ? user?.class_assigned : user.class

    // const withIcon = (component: ReactNode) => {
    //     return <div className="text-lg">{component}</div>
    // }

    console.log({ selectedStudent })

    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b ">
            <div className="flex flex-col space-y-[10px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[20px]">
                    <h4 className="">
                        {selectedStudent?.firstname
                            ? toSentenceCase(selectedStudent?.firstname)
                            : 'Student'}
                        {`'s Result`}
                    </h4>
                    <Switcher
                        unCheckedContent={<BiLockOpen className="text-lg" />}
                        checkedContent={<BiLock className="text-lg" />}
                    />
                </div>

                <TagComp
                    value={toSentenceCase('Not Computed')}
                    // defaultValue="Not Computed"
                    state="Error"
                />
                {/* <div className="flex items-center">
                    <Button
                        size="md"
                        variant="default"
                        icon={<IoMdAdd />}
                        onClick={() => setPtsModal(true)}
                    >
                        Select
                    </Button>
                </div> */}
            </div>
        </div>
    )
}

export default BodyHeader
