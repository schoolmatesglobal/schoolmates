import APIServices from '@/services/api-services'
import { useDesignation } from '@/utils/useDesignation'
import { tagValuesAtom } from './store'
import { useAtomValue } from 'jotai'
import { queryOptions } from '@/config'
import { useQuery } from '@tanstack/react-query'
// import useQuery from '@/utils/hooks/useQuery'

export const useBroadSheet = () => {
    const apiServices = new APIServices()

    const { mergedClass, isAdminPrincipal, isStudent, user } = useDesignation()

    const tagValues = useAtomValue(tagValuesAtom)

    const classN = isAdminPrincipal ? tagValues?.class?.value : mergedClass

      ////getClasses
      const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_CLASSES'],
        queryFn: () => apiServices.getAllClasses(),
        enabled: isAdminPrincipal,
        select: (data) => {
            const gac = data?.data?.map((gc) => {
                return {
                    value: gc.attributes.class_name,
                    label: gc.attributes.class_name,
                }
            })
            console.log({ gc: data, gac })
            return gac
        },
    })

    return {
        isAdminPrincipal,
        isStudent,
        classN,
        getClasses,
    }
}
