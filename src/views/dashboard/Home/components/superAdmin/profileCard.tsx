import { Card } from '@/components/ui'
import Avatar from '@/components/ui/Avatar'
import { userRole } from '@/config'
import useResponsive from '@/utils/hooks/useResponsive'
import { useDesignation } from '@/utils/useDesignation'
import { FaSchool } from 'react-icons/fa6'
import {
    HiAcademicCap,
    HiBadgeCheck,
    HiCalendar,
    HiIdentification,
    HiLocationMarker,
    HiMail,
    HiPhone,
    HiUser,
} from 'react-icons/hi'
import { PiUserDuotone } from 'react-icons/pi'
import { useHome } from '../../util/useHome'
import InfoItem from '../InfoItem'
import { toSentenceCase } from '@/utils/logics'
import OnlinePing from '../OnlinePing'
import classNames from '@/utils/classNames'
// import { useHome } from '../util/useHome'
// import SummaryRow from './SummaryRow'

const ProfileCard = () => {
    // const user = useSessionUser((state) => state.user)
    const { isStudent, user, mergedClass } = useDesignation()

    const {
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
    } = useHome()

    const avatarProps = {
        ...(user?.image ? { src: user?.image } : { icon: <PiUserDuotone /> }),
    }

    const { smaller } = useResponsive()

    const period = currentAcademicPeriod?.period
        ? currentAcademicPeriod?.period
        : '***'
    const term = currentAcademicPeriod?.term
        ? currentAcademicPeriod?.term
        : '***'
    const session = currentAcademicPeriod?.session
        ? currentAcademicPeriod?.session
        : '***'

    console.log({ user, mergedClass, currentAcademicPeriod })

    return (
        <Card className="overflow-hidden border-gray-200 dark:border-gray-700 bg-white p-2 lg:p-4">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b-2 border-gradient-to-r from-blue-200 via-indigo-200 to-purple-200 ">
                <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 ">
                        <img
                            src="/img/others/clap2.png"
                            className="h-8 w-auto sm:h-10"
                            alt="Welcome"
                        />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white line-clamp-1">
                            Welcome {toSentenceCase(user?.surname) || 'User'}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-0">
                            {`Super Admin's Dashboard`}
                        </p>
                    </div>
                </div>
                <div className="shrink-0 flex items-center px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full text-sm sm:text-base font-semibold text-gray-900 dark:text-white shadow-sm ">
                    <HiBadgeCheck className="w-5 h-5 mr-[5px]" />
                    {userRole(user?.designation_id, true)}
                </div>
            </div>

            {/* Profile Content */}
            <div className="mt-8">
                <div className="flex flex-col xl:flex-row gap-8 xl:gap-8">
                    {/* Avatar Section */}
                    <div className="flex-shrink-0 flex justify-center xl:justify-start">
                        <div className="relative group">
                            <Avatar
                                size={smaller.lg ? 120 : 160}
                                {...avatarProps}
                                className={classNames(
                                    'relative ring-4  ring-white  shadow-xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.05] border-2 border-white',
                                    {
                                        'bg-primary': !user?.image,
                                    },
                                )}
                            />
                            <OnlinePing />
                        </div>
                    </div>

                    {/* Information Grid */}
                    <div className="flex-1 min-w-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {/* Personal Information */}
                            <div className="space-y-4">
                                <InfoItem
                                    Icon={HiIdentification}
                                    title="Full Name"
                                    value={
                                        `${toSentenceCase(user?.firstname) || ''} ${toSentenceCase(user?.middlename) || ''} ${toSentenceCase(user?.surname) || ''}`.trim() ||
                                        'N/A'
                                    }
                                />
                                <InfoItem
                                    Icon={HiUser}
                                    title="Username"
                                    value={user?.userName || 'N/A'}
                                />
                                <InfoItem
                                    Icon={HiMail}
                                    title="Email"
                                    value={
                                        user?.email ||
                                        user?.email_address ||
                                        'N/A'
                                    }
                                />
                            </div>

                            {/* Professional Information */}
                            <div className="space-y-4">
                                <InfoItem
                                    Icon={HiBadgeCheck}
                                    title="Designation"
                                    value={
                                        userRole(user?.designation_id, true) ||
                                        'N/A'
                                    }
                                />
                                <InfoItem
                                    Icon={HiAcademicCap}
                                    title={isStudent ? 'Class' : 'Department'}
                                    value={
                                        (isStudent
                                            ? toSentenceCase(mergedClass)
                                            : toSentenceCase(
                                                  user?.department,
                                              )) || 'N/A'
                                    }
                                />
                                <InfoItem
                                    Icon={FaSchool}
                                    title="Campus"
                                    value={
                                        toSentenceCase(user?.campus) || 'N/A'
                                    }
                                />
                            </div>

                            {/* Contact & Academic Information */}
                            <div className="space-y-4">
                                <InfoItem
                                    Icon={HiPhone}
                                    title="Phone Number"
                                    value={user?.phoneno || 'N/A'}
                                />
                                <InfoItem
                                    Icon={HiLocationMarker}
                                    title="Address"
                                    value={
                                        toSentenceCase(user?.address) || 'N/A'
                                    }
                                />
                                <InfoItem
                                    Icon={HiCalendar}
                                    title="Academic Period"
                                    value={`${period ?? '***'} - ${term ?? '***'} - ${session ?? '***'}`}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default ProfileCard
