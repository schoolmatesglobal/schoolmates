import Loading from '@/components/shared/Loading'
import KpiSummary from './components/KpiSummary'
import RecentCampaign from './components/RecentCampaign'
import AdsPerformance from './components/AdsPerformance'
import LeadPerformance from './components/LeadPerformance'
import { apiGetMarketingDashboard } from '@/services/DashboardService'
import useSWR from 'swr'
import type { GetMarketingDashboardResponse } from './types'
import { useEffect, useState } from 'react'
import { marketingData } from '@/mock/data/dashboardData'
import UserSummary from './components/userSummary'

export type KpiType = {
    value: number
    growShrink: number
}

export type kpiSummaryType = {
    totalMarketingSpend: KpiType
    roi: KpiType
    conversionRates: KpiType
    totalLeads: KpiType
}

export type MarketingDataType = {
    kpiSummary: kpiSummaryType
}

const HomeDashboard = () => {
    const [data, setData] = useState<MarketingDataType | null>(null)
    // const { data, isLoading } = useSWR(
    //     ['/api/dashboard/marketing'],
    //     () => apiGetMarketingDashboard<GetMarketingDashboardResponse>(),
    //     {
    //         revalidateOnFocus: false,
    //         revalidateIfStale: false,
    //         revalidateOnReconnect: false,
    //     },
    // )

    useEffect(() => {
        setData(marketingData)
    }, [])

    return (
        <Loading loading={data === null}>
            {/* <Loading loading={isLoading}> */}
            {data && (
                <div className="flex flex-col gap-4">
                    {/* <KpiSummary data={data.kpiSummary} /> */}
                    <UserSummary />
                    {/* <div className="grid grid-cols-1 xl:grid-cols-3 gap-y-4 xl:gap-x-4">
                        <div className="col-span-2">
                            <AdsPerformance data={data.adsPerformance} />
                        </div>
                        <LeadPerformance data={data.leadPerformance} />
                    </div>
                    <RecentCampaign data={data.recentCampaign} /> */}
                </div>
            )}
        </Loading>
    )
}

export default HomeDashboard
