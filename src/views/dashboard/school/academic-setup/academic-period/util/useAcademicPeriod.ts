import { OptionType } from '@/@types/common'
import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { uniqueArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import _ from 'lodash'

export const useAcademicPeriod = () => {
    const apiServices = new APIServices()

    // get academic period ////

    // get current academic period ////
    const getCurrentAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
            // console.log({ capData: data })
            const res = data?.data
            return res ?? ({} as GetCurrentAcademicPeriodD)
        },
    })

    // get academic period ////
    const getAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_ACADEMIC_PERIOD'],
        queryFn: apiServices.getAcademicPeriod,
        enabled: true,
        select: (data) => {
            const res = data?.data
            const sessionOpts = res?.map((item) => ({
                value: item.session,
                label: item.session,
            }))
            const sorted = _?.sortBy(sessionOpts, 'value')
            const unique = uniqueArray(sorted, 'value')
            console.log({ capData: data, res, sessionOpts, sorted, unique })
            return unique ?? ([] as OptionType[])
        },
    })

    // post current academic period ///
    const addCurrentAcademicPeriod = useMutation({
        mutationFn: apiServices.postCurrentAcademicPeriod,
    })

    // post academic period //
    const addAcademicPeriod = useMutation({
        mutationFn: apiServices.postAcademicPeriod,
    })

    useAutoSignOutOn401([
        addCurrentAcademicPeriod.error,
        getCurrentAcademicPeriod.error,
        getAcademicPeriod.error,
        addAcademicPeriod.error,
    ])

    return {
        addCurrentAcademicPeriod,
        getCurrentAcademicPeriod,
        getAcademicPeriod,
        addAcademicPeriod,
    }
}
