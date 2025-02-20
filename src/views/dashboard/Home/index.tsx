import { useSessionUser } from '@/store/authStore'
import { useEffect } from 'react'
import UserSummary from './components/userSummary'
import { useHome } from './util/hook'

const HomePage = () => {
    const {
        getSchoolQuery: { data: dataGs, isFetching: isFetchingGs },
    } = useHome()
    const user = useSessionUser((state) => state.user)
   
    const setUser = useSessionUser((state) => state.setUser)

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

    // useEffect(() => {
    //     // setData(marketingData)
    //     setResultType(resultTypeData)
    // }, [])

    return (
        <div className="flex flex-col gap-4">
            <UserSummary />
        </div>
    )
}

export default HomePage
