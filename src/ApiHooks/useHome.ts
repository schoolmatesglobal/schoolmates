import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser, useToken } from '@/store/authStore'
import queryKeys from '@/utils/queryKeys'
import { useMutation, useQuery, skipToken } from '@tanstack/react-query'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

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

    const [getSQStatus, setGetSQStatus] = useState(true)
    const { token } = useToken()
    const signedIn = useSessionUser((state) => state.session.signedIn)

    const getSQ = Boolean(token && signedIn)
    // const getSQ = Boolean(token && signedIn && getSQStatus)

    const { pathname } = useLocation()

    const isHome = pathname === '/home'

    console.log({ isHome })

    // const [initiateGetSchool, setInitiateGetSchool] = useState(true)
    // const user = useSessionUser((state) => state.user)
    // const setUser = useSessionUser((state) => state.setUser)
    // const signedIn = useSessionUser((state) => state.session.signedIn)

    // const authenticated = Boolean(signedIn)

    const getSchoolQuery = useQuery<schoolQueryType, Error>({
        ...queryOptions,
        queryKey: [queryKeys.GET_SCHOOL],
        queryFn: () => apiServices.getSchool(),
        // queryFn: isHome ? () => apiServices.getSchool() : skipToken,
        enabled: getSQ,
        // retryOnMount: false,

        select(data) {
            const fdata = apiServices.formatData(data)
            // console.log({ sdata: data, fdata, getSQStatus })
            if (fdata.length) {
                return fdata[0]
            }
        },

        // onSuccess: (data) => {
        //     console.log({ data })

        // },
    })

    return {
        getSchoolQuery,
        setGetSQStatus,
        getSQStatus,
    }
}
