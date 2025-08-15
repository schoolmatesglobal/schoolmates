import { Card } from '@/components/ui'
import { IoIosPeople, IoMdPeople } from 'react-icons/io'
import { NumericFormat } from 'react-number-format'
import { useHome } from '../../util/useHome'
import ReportChart from '../reportChart'
import { WidgetCard } from '../widgetCard'
import ProfileCard from './profileCard'

const PrincipalHome = () => {
    const {
        getSchoolPopulation: {
            data: schoolPopulation,
            isLoading: isLoadingPopulation,
        },
    } = useHome()

    console.log({
        schoolPopulation,
    })

    return (
        <div className="flex flex-col gap-4">
            <ProfileCard />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[250px]">
                <Card className="h-full">
                    <ReportChart
                        loading={isLoadingPopulation}
                        data={schoolPopulation}
                    />
                </Card>
                <div className="flex flex-col space-y-[20px]">
                    <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:space-x-[20px]">
                        <WidgetCard
                            title="Staffs"
                            subtitle=""
                            value={
                                <NumericFormat
                                    displayType="text"
                                    value={
                                        Number(
                                            schoolPopulation?.staffs?.total,
                                        ) || 0
                                    }
                                    thousandSeparator={true}
                                />
                            }
                            icon={<IoIosPeople />}
                            iconClass="bg-blue-900"
                        />
                        <WidgetCard
                            title="Teachers"
                            subtitle=""
                            value={
                                <NumericFormat
                                    displayType="text"
                                    value={
                                        Number(
                                            schoolPopulation?.teachers?.total,
                                        ) || 0
                                    }
                                    thousandSeparator={true}
                                />
                            }
                            icon={<IoMdPeople />}
                            iconClass="bg-blue-900"
                        />
                    </div>
                    <Card className="h-full">
                        <h4 className="text-lg font-bold text-white">
                            Total Number of Classes
                        </h4>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default PrincipalHome
