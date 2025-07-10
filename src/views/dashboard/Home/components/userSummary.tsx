import { Card } from '@/components/ui'
import Avatar from '@/components/ui/Avatar'
import { userRole } from '@/config'
import { useSessionUser } from '@/store/authStore'
import classNames from '@/utils/classNames'
import useResponsive from '@/utils/hooks/useResponsive'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { PiUserDuotone } from 'react-icons/pi'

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
                    'mb-[0px] text-[15px] text-black font-semibold line-clamp-1',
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

const UserSummary = () => {
    // const user = useSessionUser((state) => state.user)
    const { isStudent, user, mergedClass } = useDesignation()

    const avatarProps = {
        ...(user?.image ? { src: user?.image } : { icon: <PiUserDuotone /> }),
    }

    const { smaller } = useResponsive()

    console.log({ user, mergedClass })

    return (
        <Card>
            <div className="flex flex-col px-0 md:px-3 lg:px-5">
                <div className="flex flex-col space-y-[10px] md:space-y-0 md:flex-row md:justify-between mb-6 pb-3 md:mb-2 md:pb-3 pt-3 border-b">
                    <div className="flex items-center space-x-[10px]">
                        <img
                            src="/img/others/clap2.png"
                            className="h-[35px] w-fit"
                        />
                        <h4 className="flex justify-center items-center line-clamp-1">
                            Welcome {user?.surname}
                            {/* Welcome {userRole(user?.designation_id, true)} */}
                        </h4>
                    </div>
                    <div className="bg-gray-100 h-[40px] px-3 md:px-5 md:py-3 rounded-[15px] flex justify-center items-center font-semibold text-gray-900 text-[17px]">
                        {userRole(user?.designation_id, true)}
                    </div>
                </div>
                <div className="flex flex-col space-y-[5px] md:flex-row md:items-center md:space-x-10  ">
                    <div className="">
                        <Avatar
                            size={smaller.lg ? 100 : 150}
                            {...avatarProps}
                            className="mx-auto bg-primary ring-[4px] ring-primary"
                            // className="px-[20px]"
                        />
                    </div>
                    <div className="flex flex-col md:flex-row md:flex-wrap md:items-start w-full ">
                        <div className="mt-4 px-[0px] flex-[1]">
                            <SummaryRow
                                title="Full Name:"
                                value={`${user?.firstname} ${user?.middlename} ${user?.surname}`}
                            />
                            <SummaryRow
                                title="Username:"
                                value={user?.userName}
                            />
                            <SummaryRow
                                title="Email:"
                                value={
                                    user?.email
                                        ? user?.email
                                        : user?.email_address
                                }
                            />
                        </div>
                        <div className="mt-4 px-[0px]  flex-[1]  ">
                            <SummaryRow
                                title="Designation Name:"
                                value={userRole(user?.designation_id, true)}
                            />
                            <SummaryRow
                                title={isStudent ? 'Class' : 'Department:'}
                                value={
                                    isStudent ? mergedClass : user?.department
                                }
                            />
                            <SummaryRow title="Campus:" value={user?.campus} />
                        </div>
                        <div className="mt-4 px-[0px] flex-[1]">
                            <SummaryRow
                                title="Phone Number:"
                                value={
                                    user?.phoneno
                                        ? user?.phoneno
                                        : '*** *** ***'
                                }
                            />
                            <SummaryRow
                                title="Address:"
                                value={
                                    user?.address
                                        ? user?.address
                                        : '*** *** *** ***'
                                }
                            />
                            <SummaryRow title="" value="" />
                        </div>
                    </div>
                </div>
            </div>

            <div>{/* <Spinner size={40} indicator={ImSpinner6} /> */}</div>
        </Card>
    )
}

export default UserSummary
