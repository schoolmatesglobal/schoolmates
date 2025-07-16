import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useAtomValue } from 'jotai'
import { tagValuesAtom } from './store'
import { settings, settingsEnd } from './constant'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

const useSheet = (secondHalfType: string = 'start') => {
    const apiServices = new APIServices()

    const tagValues = useAtomValue(tagValuesAtom)

    const allSettings = secondHalfType === 'end' ? settingsEnd : settings

    const {
        // mergedClass: classN,
        // isStudent,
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
            // console.log({ kData: data })
            return data.data ?? []
        },
    })

    ////getSheetSettings ///
    const getSheetSettings = useQuery({
        ...queryOptions,
        queryKey: [
            'GET_SHEET_SETTINGS',
            user?.sch_id,
            user?.campus,
            tagValues?.term?.value,
            tagValues?.period?.value,
        ],
        queryFn: () =>
            apiServices.getSheetSettings(
                user?.sch_id as string,
                user?.campus as string,
                tagValues?.term?.value as string,
                tagValues?.period?.value as string,
            ),
        enabled: Boolean(!isPreSchool && user?.sch_id && user?.campus),
        select: (data) => {
            const dt = data?.data?.sheet_sections
            const newData = allSettings.map((s) => {
                return {
                    ...s,
                    value: dt?.some((dt) => dt?.id === s?.id) ? '1' : '0',
                }
            })
            console.log({ kData: data, dt, allSettings, newData })
            return newData ?? []
        },
    })

    ///Post sheet settings ////
    const postSheetSettings = useMutation({
        mutationFn: apiServices.postSheetSettings,
    })

    useAutoSignOutOn401([
        getSheetSettings.error,
        getSheetSections.error,
        postSheetSettings.error,
    ])

    return { getSheetSections, postSheetSettings, getSheetSettings, user }
}

export default useSheet
