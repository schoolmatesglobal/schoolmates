import { Card } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import Avatar from '@/components/ui/Avatar'
import React from 'react'
import classNames from '@/utils/classNames'
import { userRole } from '@/config'
import { toSentenceCase } from '@/utils/function'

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
    const user = useSessionUser((state) => state.user)

    const avatarProps = {
        ...{ src: user?.image },
    }

    console.log({ user })

    return (
        <Card>
            <div className="flex flex-col ">
                <div className="flex justify-between mb-[20px] pb-[10px] md:mb-[0px] md:pb-[5px] pt-[5px] border-b">
                    <h4 className="flex justify-center items-center">
                        Welcome {user?.surname}
                        {/* Welcome {userRole(user?.designation_id, true)} */}
                    </h4>
                    <div className="bg-gray-100 h-[40px] px-[10px] md:px-[20px] md:py-[5px] rounded-[15px] flex justify-center items-center font-semibold text-gray-900 text-[17px]">
                        {userRole(user?.designation_id, true)}
                    </div>
                </div>
                <div className="flex flex-col space-y-[5px] md:flex-row md:items-center md:space-x-[50px]  ">
                    <div className="">
                        <Avatar
                            size={150}
                            {...avatarProps}
                            className="mx-auto bg-primary ring-[4px] ring-primary"
                            // className="px-[20px]"
                        />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start w-full ">
                        <div className="mt-4 px-[0px] flex-[1]">
                            <SummaryRow
                                title="Full Name:"
                                value={`${user?.firstname} ${user?.middlename} ${user?.surname}`}
                            />
                            <SummaryRow
                                title="Username:"
                                value={user?.userName}
                            />
                            <SummaryRow title="Email:" value={user?.email} />
                        </div>
                        <div className="mt-4 px-[0px]  flex-[1]  ">
                            <SummaryRow
                                title="Designation Name:"
                                value={userRole(user?.designation_id, true)}
                            />
                            <SummaryRow
                                title="Department:"
                                value={user?.department}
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
                                value={user?.address}
                            />
                            <SummaryRow title="" value="" />
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default UserSummary
