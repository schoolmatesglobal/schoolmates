import Loading from '@/components/shared/Loading'
import { marketingData } from '@/mock/data/dashboardData'
import { useEffect, useState } from 'react'
import UserSummary from './components/userSummary'
import { useHome } from '@/ApiHooks/useHome'
import { useSessionUser } from '@/store/authStore'
import { MarketingDataType } from './types'

const HomePage = () => {
    const {
        getSchoolQuery: {
            data: dataGs,
            isLoading: isLoadingGs,
            isFetching: isFetchingGs,
        },
    } = useHome()
    const user = useSessionUser((state) => state.user)
    const setUser = useSessionUser((state) => state.setUser)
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

    const allLoading = isLoadingGs

    useEffect(() => {
        if (dataGs) {
            setUser({
                ...user,
                school: {
                    ...dataGs,
                },
            })
        }
    }, [dataGs, isFetchingGs])

    useEffect(() => {
        setData(marketingData)
    }, [])

    return (
        <Loading loading={allLoading}>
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

export default HomePage
