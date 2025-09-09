import { Card } from '@/components/ui'
import { FaChalkboardTeacher } from 'react-icons/fa'
import { FaUsers, FaUserTie } from 'react-icons/fa6'
import { useHome } from '../../util/useHome'
import ReportChart from '../reportChart'
import StaffCard from '../StaffCard'
import ProfileCard from './profileCard'

const PrincipalHome = () => {
    const {
        getSchoolPopulation: {
            data: schoolPopulation,
            isLoading: isLoadingPopulation,
        },
    } = useHome()

    const allLoading = isLoadingPopulation

    console.log({
        schoolPopulation,
    })

    return (
        <div className="flex flex-col gap-4">
            <ProfileCard />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 min-h-[250px]">
                <div className="flex flex-col space-y-[20px]">
                    <Card className="p-2 lg:p-4 bg-white">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                                Staff Overview
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">
                                View staff distribution and personnel metrics
                            </p>
                        </div>
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                            {/* Total Staffs */}
                            <StaffCard
                                title="Total Staffs"
                                className="from-blue-500 to-blue-600"
                                value={
                                    Number(schoolPopulation?.staffs?.total) || 0
                                }
                                Icon={<FaUsers className="text-xl" />}
                            />

                            {/* Teachers */}
                            <StaffCard
                                title="Teaching Staffs"
                                className="from-green-500 to-green-600"
                                value={
                                    Number(schoolPopulation?.teachers?.total) ||
                                    0
                                }
                                Icon={
                                    <FaChalkboardTeacher className="text-xl" />
                                }
                            />

                            {/* Non-Teaching Staff */}
                            <StaffCard
                                title="Non-Teaching Staffs"
                                className="from-purple-500 to-purple-600"
                                value={
                                    (Number(schoolPopulation?.staffs?.total) ||
                                        0) -
                                    (Number(
                                        schoolPopulation?.teachers?.total,
                                    ) || 0)
                                }
                                Icon={<FaUserTie className="text-xl" />}
                            />
                        </div>
                    </Card>
                    <Card className="p-2 lg:p-4 h-full">
                        <ReportChart
                            loading={allLoading}
                            data={schoolPopulation}
                        />
                    </Card>
                </div>
                <Card className="h-full p-2 lg:p-4">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                            Audit Logs
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Monitor system activities and user actions
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default PrincipalHome
