import { useHome } from '@/ApiHooks/useHome'
import Loading from '@/components/shared/Loading'
import { useSessionUser } from '@/store/authStore'
import { useEffect } from 'react'

const Home = () => {
    const {
        getSchoolQuery: { data, isSuccess, isLoading, isFetching },
        setGetSQStatus,
        getSQStatus
    } = useHome()
    const user = useSessionUser((state) => state.user)
    const setUser = useSessionUser((state) => state.setUser)

    console.log({ data, user, isFetching, isSuccess, getSQStatus })

    useEffect(() => {
        if (data) {
            setUser({
                ...user,
                school: {
                    ...data,
                },
            })
        }
    }, [data, isFetching])

    // useEffect(() => {
    //     !isFetching && isSuccess && data && setGetSQStatus(false)
    // }, [isFetching])

    return (
        <>
            {/* {isLoading ? <p>Pending</p> : <p>not pending</p>} */}
            {isLoading ? (
                <div className="flex flex-auto flex-col h-[100vh]">
                    <Loading loading={true} />
                </div>
            ) : (
                <div>Home </div>
                // <div>Home {getSchoolQuery.data?.schname}</div>
            )}
        </>
    )
}

export default Home
