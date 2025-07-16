import { ScoreSettings } from '@/@types/common'
import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'

const useScores = () => {
    const apiServices = new APIServices()

    const {
        // mergedClass: classN,
        // isStudent,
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
            const ktd = data?.data

            const res: ScoreSettings = {
                id: ktd?.score_option?.id ?? 1,
                assessment_type: ktd?.score_option?.assessment_type ?? 1,
                is_default: ktd?.score_option?.is_default ?? 0,
                label: ktd?.value ?? '40-60',
                segments: ktd?.value?.split('-')?.map(Number) ?? [40, 60],
            }
            console.log({ kkkData: data, res })

            return res
        },
    })

    ///// Post score settings ////
    const postScoreSettings = useMutation({
        mutationFn: apiServices.postScoreSettings,
    })

    useAutoSignOutOn401([
        getScores.error,
        getScoreSettings.error,
        postScoreSettings.error,
    ])

    return {
        getScores,
        postScoreSettings,
        getScoreSettings,
        user,
    }
}

export default useScores
