import Chart from '@/components/shared/Chart'
import Spinner from '@/components/ui/Spinner'
import { GetSchoolPopulationD } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { BiFemale, BiMale } from 'react-icons/bi'

const ReportChart = ({
    loading,
    data: studentData,
    className,
}: {
    loading: boolean
    data?: GetSchoolPopulationD
    className?: string
}) => {
    const COLOR_1 = '#2a85ff'
    const COLOR_2 = '#7cbc7d'
    const COLOR_3 = '#ff6a55'
    const COLOR_4 = '#8C62FF'
    const COLOR_5 = '#fbc13e'
    const COLOR_6 = '#00C7BE'
    const COLOR_7 = '#FE964A'
    const COLOR_8 = '#febb7b'
    const COLOR_9 = '#7cd2fa'
    const COLOR_10 = '#bee9d3'

    const COLORS = [
        COLOR_1,
        COLOR_2,
        COLOR_3,
        COLOR_4,
        COLOR_5,
        COLOR_6,
        COLOR_7,
        COLOR_8,
        COLOR_9,
        COLOR_10,
    ]

    // const data = {
    //     labels: ['Desktop', 'Mobile', 'Tablet'],
    //     series: [35103, 24633, 14441],
    //     percentage: [42.1, 33.7, 19.6],
    // }

    // Student data based on gender from studentData
    const studentGenderData = {
        labels: ['Boys', 'Girls'],
        series: [
            studentData?.students?.male || 0,
            studentData?.students?.female || 0,
        ],
        percentage: [
            studentData?.students?.total
                ? Math.round(
                      (studentData.students.male / studentData.students.total) *
                          100 *
                          10,
                  ) / 10
                : 0,
            studentData?.students?.total
                ? Math.round(
                      (studentData.students.female /
                          studentData.students.total) *
                          100 *
                          10,
                  ) / 10
                : 0,
        ],
    }

    console.log({
        studentData,
    })

    return (
        <div>
            {/* <div className="flex items-center justify-between mb-4 md:mb-0">
                <h4>Students</h4>
            </div> */}
            <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                    Students
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Comprehensive students statistics
                </p>
            </div>
            {!loading && (
                <div
                    className={classNames(
                        'flex flex-col lg:flex-row lg:items-center lg:justify-between w-full',
                        className,
                    )}
                >
                    <div className="mt-0 flex justify-center gap-6 mx-auto">
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="bg-[#2a85ff]/10 p-2 rounded-full">
                                <BiMale
                                    className={`text-[60px] text-[#2a85ff]`}
                                />
                            </div>
                            <div className="text-center">
                                <span>Boys</span>
                                <h4>{studentGenderData.series[0]}</h4>
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="bg-[#f48739]/10 p-2 rounded-full">
                                <BiFemale
                                    className={`text-[60px] text-[#f48739]`}
                                />
                            </div>
                            <div className="text-center">
                                <span>Girls</span>
                                <h4>{studentGenderData.series[1]}</h4>
                            </div>
                        </div>
                    </div>
                    <div className="mt-0 flex justify-center lg:justify-end items-center w-full">
                        <Chart
                            height={200}
                            width={200}
                            series={studentGenderData.series}
                            customOptions={{
                                colors: [COLORS[0], COLORS[6]],
                                labels: studentGenderData.labels,
                                plotOptions: {
                                    pie: {
                                        donut: {
                                            labels: {
                                                show: true,
                                                total: {
                                                    show: true,
                                                    showAlways: true,
                                                    label: '',
                                                    formatter: function () {
                                                        return ''
                                                    },
                                                },
                                            },
                                            size: '50%',
                                        },
                                    },
                                },
                                tooltip: {
                                    theme: 'dark',
                                    custom: function ({
                                        series,
                                        seriesIndex,
                                        dataPointIndex,
                                        w,
                                    }) {
                                        const label =
                                            w.config.labels[dataPointIndex] ||
                                            studentGenderData.labels[
                                                seriesIndex
                                            ]
                                        return (
                                            '<div style="background: #000; color: #fff; padding: 8px; border-radius: 4px;">' +
                                            '<span>' +
                                            label +
                                            ': ' +
                                            series[seriesIndex] +
                                            '</span>' +
                                            '</div>'
                                        )
                                    },
                                },
                            }}
                            type="donut"
                        />
                    </div>
                </div>
            )}
            {loading && (
                <div className="flex items-center justify-center min-h-[250px]">
                    <Spinner size={40} />
                </div>
            )}
        </div>
    )
}

export default ReportChart
