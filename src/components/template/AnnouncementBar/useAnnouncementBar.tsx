import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useDesignation } from '@/utils/useDesignation'
import { useQuery } from '@tanstack/react-query'

export const useAnnouncementBar = () => {
    const { user } = useDesignation()

    // console.log({
    //     user,
    // })

    const apiServices = new APIServices()

    const getAnnouncements = useQuery({
        ...queryOptions,
        queryKey: ['GET_ANNOUNCEMENTS', user?.sch_id],
        queryFn: () => apiServices.getAnnouncements(user?.sch_id as string),
        select(data) {
            const dt = data?.data

            const LowPriority = dt
                ?.filter((item) => item.priority === 'low')
                ?.map((item) => item.description)
            const HighPriority = dt?.filter((item) => item.priority === 'high')
            const MediumPriority = dt?.filter(
                (item) => item.priority === 'medium',
            )

            console.log({
                anData: data,
                dt,
                LowPriority,
                HighPriority,
                MediumPriority,
            })
            return {
                LowPriority,
                HighPriority,
                MediumPriority,
            }
        },
    })

    useAutoSignOutOn401([getAnnouncements.error])

    return {
        getAnnouncements,
    }
}
