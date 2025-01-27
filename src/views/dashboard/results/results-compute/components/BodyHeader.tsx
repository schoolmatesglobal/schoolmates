import { Skeleton, Switcher } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import { useAtomValue } from 'jotai'
import { BiLock, BiLockOpen } from 'react-icons/bi'
import { resultStatusAtom, selectedStudentAtom } from '../util/store'
import { TagComp } from './TagComp'

// Define the shape of OptionType explicitly

const BodyHeader = ({ subjectsLoading }: { subjectsLoading: boolean }) => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const resultStatus = useAtomValue(resultStatusAtom)

    const user = useSessionUser((state) => state.user)

    // const [resultStatus, setResultStatus] = useAtom(resultStatusAtom)

    const classN = user?.class_assigned ? user?.class_assigned : user.class

    // const withIcon = (component: ReactNode) => {
    //     return <div className="text-lg">{component}</div>
    // }

    // console.log({ selectedStudent })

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
                        disabled={!resultStatus}
                    />
                </div>

                {!subjectsLoading && (
                    <TagComp
                        value={
                            resultStatus === 'not-released'
                                ? 'Not Released'
                                : resultStatus === 'released'
                                  ? 'Released'
                                  : 'Not Computed'
                        }
                        // defaultValue="Not Computed"
                        state={
                            resultStatus === 'not-released'
                                ? 'Warning'
                                : resultStatus === 'released'
                                  ? 'Success'
                                  : 'Error'
                        }
                    />
                )}
                {subjectsLoading && (
                    <Skeleton width={120} height={20} animation={true} />
                )}
            </div>
        </div>
    )
}

export default BodyHeader
