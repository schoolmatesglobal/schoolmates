import { Switcher } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import { useAtomValue } from 'jotai'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { selectedStudentAtom } from '../util/store'
import { TagComp } from './TagComp'

// Define the shape of OptionType explicitly

const BodyHeader = () => {
    
    const selectedStudent = useAtomValue(selectedStudentAtom)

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
            </div>
        </div>
    )
}

export default BodyHeader
