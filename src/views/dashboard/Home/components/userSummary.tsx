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
                className={classNames('mb-[0px]', {
                    'text-white': !title,
                })}
            >
                {title ? title : 'title'}
            </p>
            <p
                className={classNames(
                    'mb-[0px] text-[18px] text-black font-semibold line-clamp-1',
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
            <div className="flex flex-col gap-4">
                <h4 className="mb-[5px] mt-[5px]">User Role</h4>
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
                            <SummaryRow title="Email:" value={user?.userName} />
                        </div>
                        <div className="mt-4 px-[0px]  flex-[1]  ">
                            <SummaryRow
                                title="Designation Name:"
                                value={userRole(user?.designation_id, true)}
                            />
                            <SummaryRow title="Department:" value="John Doe2" />
                            <SummaryRow title="Campus:" value={user?.campus} />
                        </div>
                        <div className="mt-4 px-[0px] flex-[1]">
                            <SummaryRow
                                title="Phone Number:"
                                value={user?.campus}
                            />
                            <SummaryRow title="title3" value={user?.userName} />
                            <SummaryRow title="" value="" />
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default UserSummary
