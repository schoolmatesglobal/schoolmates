import Loading from '@/components/shared/Loading'
import { marketingData } from '@/mock/data/dashboardData'
import { useEffect, useState } from 'react'
import UserSummary from './components/userSummary'
import { useSessionUser } from '@/store/authStore'
import { MarketingDataType } from './util/types'
import { useHome } from './util/hook'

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
                    <UserSummary />
                </div>
            )}
        </Loading>
    )
}

export default HomePage
