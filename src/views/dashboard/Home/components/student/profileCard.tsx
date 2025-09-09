import { Card } from '@/components/ui'
import Avatar from '@/components/ui/Avatar'
import { userRole } from '@/config'
import useResponsive from '@/utils/hooks/useResponsive'
import { useDesignation } from '@/utils/useDesignation'
import { PiUserDuotone } from 'react-icons/pi'
import { useHome } from '../../util/useHome'
import SummaryRow from '../SummaryRow'
import OnlinePing from '../OnlinePing'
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
        <Card className="overflow-hidden">
            <div className="p-4 sm:p-6 lg:p-8">
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                            <img
                                src="/img/others/clap2.png"
                                className="h-8 w-auto sm:h-10"
                                alt="Welcome"
                            />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h4 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white truncate">
                                Welcome {user?.surname || 'User'}
                            </h4>
                        </div>
                    </div>
                    <div className="flex-shrink-0">
                        <div className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full text-sm sm:text-base font-semibold text-gray-900 dark:text-white shadow-sm">
                            {userRole(user?.designation_id, true)}
                        </div>
                    </div>
                </div>

                {/* Profile Content */}
                <div className="mt-6">
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                        {/* Avatar Section */}
                        <div className="flex-shrink-0 flex justify-center xl:justify-start">
                            <div className="relative group">
                                <Avatar
                                    size={smaller.lg ? 120 : 160}
                                    {...avatarProps}
                                    className="relative bg-black/50 ring-4 ring-white shadow-xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.05] border-2 border-white/50"
                                />
                                <OnlinePing />
                            </div>
                        </div>

                        {/* Information Grid */}
                        <div className="flex-1 min-w-0">
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {/* Personal Information */}
                                <div className="space-y-4">
                                    <h5 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-200 dark:border-gray-700 pb-2">
                                        Personal Information
                                    </h5>
                                    <SummaryRow
                                        title="Full Name"
                                        value={`${user?.firstname || ''} ${user?.middlename || ''} ${user?.surname || ''}`.trim()}
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title="Username"
                                        value={user?.userName || 'N/A'}
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title="Email"
                                        value={
                                            user?.email ||
                                            user?.email_address ||
                                            'N/A'
                                        }
                                        className="border-b-0 mb-3"
                                    />
                                </div>

                                {/* Professional Information */}
                                <div className="space-y-4">
                                    <h5 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-200 dark:border-gray-700 pb-2">
                                        Professional Details
                                    </h5>
                                    <SummaryRow
                                        title="Designation"
                                        value={userRole(
                                            user?.designation_id,
                                            true,
                                        )}
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title={
                                            isStudent ? 'Class' : 'Department'
                                        }
                                        value={
                                            isStudent
                                                ? mergedClass
                                                : user?.department || 'N/A'
                                        }
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title="Campus"
                                        value={user?.campus || 'N/A'}
                                        className="border-b-0 mb-3"
                                    />
                                </div>

                                {/* Contact & Academic Information */}
                                <div className="space-y-4 md:col-span-2 xl:col-span-1">
                                    <h5 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-200 dark:border-gray-700 pb-2">
                                        Contact & Academic
                                    </h5>
                                    <SummaryRow
                                        title="Phone Number"
                                        value={user?.phoneno || 'Not provided'}
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title="Address"
                                        value={user?.address || 'Not provided'}
                                        className="border-b-0 mb-3"
                                    />
                                    <SummaryRow
                                        title="Academic Period"
                                        value={`${period} - ${term} - ${session}`}
                                        className="border-b-0 mb-3"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default ProfileCard
