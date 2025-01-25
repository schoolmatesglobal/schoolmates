import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser, useToken } from '@/store/authStore'
import queryKeys from '@/utils/queryKeys'
import { useQuery } from '@tanstack/react-query'

export type schoolQueryType = {
    queryId: string
    sch_id: string
    schemail: string
    schlogo: string
    schmotto: string
    schname: string
    schphone: string
    schwebsite: string
}

export const useHome = () => {
    const apiServices = new APIServices()

    const { token } = useToken()
    const signedIn = useSessionUser((state) => state.session.signedIn)

    const getSchoolQuery = useQuery({
        ...queryOptions,
        queryKey: [queryKeys.GET_SCHOOL],
        queryFn: () => apiServices.getSchool(),
        enabled: Boolean(token && signedIn),
        // retryOnMount: false,

        select(data) {
            // const fdata = apiServices.formatData(data)
            const gs =
                data?.data?.map((dt) => {
                    return {
                        ...dt.attributes,
                    }
                })[0] ?? null

            return gs
            // console.log({ sdata: data, fdata, getSQStatus })
            // if (fdata.length) {
            //     return fdata[0]
            // }
        },

        // onSuccess: (data) => {
        //     console.log({ data })

        // },
    })

    return {
        getSchoolQuery,
    }
}
