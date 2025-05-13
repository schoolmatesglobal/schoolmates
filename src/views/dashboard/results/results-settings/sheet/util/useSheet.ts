import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'

const useSheet = () => {
    const apiServices = new APIServices()

    const {
        mergedClass: classN,
        isStudent,
        user,
        isPreSchool,
    } = useDesignation()

    ////getSheetSections ///
    const getSheetSections = useQuery({
        ...queryOptions,
        queryKey: ['GET_SHEET_SECTIONS'],
        queryFn: () => apiServices.getSheetSections(),
        enabled: Boolean(!isPreSchool),
        select: (data) => {
            console.log({ kData: data })
            return data.data ?? []
        },
    })

    ////getSheetSettings ///
    const getSheetSettings = useQuery({
        ...queryOptions,
        queryKey: ['GET_SHEET_SETTINGS'],
        queryFn: () =>
            apiServices.getSheetSettings(
                user?.sch_id as string,
                user?.campus as string,
            ),
        enabled: Boolean(!isPreSchool && user?.sch_id && user?.campus),
        select: (data) => {
            console.log({ kData: data })
            return data.data ?? []
        },
    })

    ///Post sheet settings ////
    const postSheetSettings = useMutation({
        mutationFn: apiServices.postSheetSettings,
    })

    return { getSheetSections, postSheetSettings, getSheetSettings, user }
}

export default useSheet
