import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import React from 'react'
import { settingsAtom } from './store'
import { useAtom } from 'jotai'

const useScores = () => {
    const apiServices = new APIServices()

    const [settings, setSettings] = useAtom(settingsAtom)

    const {
        mergedClass: classN,
        isStudent,
        user,
        isPreSchool,
    } = useDesignation()

    /////getScores ///////
    const getScores = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORES'],
        queryFn: () => apiServices.getScores(),
        enabled: Boolean(!isPreSchool),
        select: (data) => {
            console.log({ kData: data })
            return data.data ?? []
        },
    })

    ////// get score settings ////
    const getScoreSettings = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_SETTINGS'],
        queryFn: () =>
            apiServices.getScoreSettings(
                user?.sch_id as string,
                user?.campus as string,
            ),
        enabled: Boolean(!isPreSchool),
        select: (data) => {
            console.log({ kkkData: data })

            return data.data ?? {}
        },
    })

    ///// Post score settings ////
    const postScoreSettings = useMutation({
        mutationFn: apiServices.postScoreSettings,
    })

    return {
        getScores,
        postScoreSettings,
        getScoreSettings,
        user,
    }
}

export default useScores
