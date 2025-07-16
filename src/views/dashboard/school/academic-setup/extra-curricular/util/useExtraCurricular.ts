import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray, toSentenceCase } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useExtraCurricularStore } from './extraCurricularStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useExtraCurricular = () => {
    const apiServices = new APIServices()

    const { tableData, setTableData, filterValue, setFilterValue } =
        useExtraCurricularStore((state) => state)

    const user = useSessionUser((state) => state.user)

    const queryFn = user?.is_preschool
        ? apiServices.getPreExtraCurricular()
        : apiServices.getExtraCurricular()

    const mutationAddFn = user?.is_preschool
        ? apiServices.addPreExtraCurricular
        : apiServices.addExtraCurricular

    const mutationDeleteFn = user?.is_preschool
        ? apiServices.deletePreExtraCurricular
        : apiServices.deleteExtraCurricular

    /// getExtraCurricular
    const getExtraCurricular = useQuery({
        ...queryOptions,
        queryKey: ['GET_EXTRA_CURRICULAR'],
        queryFn: () => queryFn,
        // enabled: Boolean(!user?.is_preschool),
        select(data) {
            const gec = data.data?.map((gs) => {
                return {
                    name: toSentenceCase(gs?.name),
                    id: String(gs.id),
                }
            })

            const sorted = sortArray(gec, 'id', 'asc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            const filteredEC = (id?: string) => {
                return gec?.find((g) => g.id === id)
            }

            console.log({
                gecData: data,
                gec,
                sorted,
            })

            return {
                filteredEC,
                eCList: sorted,
            }
        },
    })

    //// postExtraCurricular
    const postExtraCurricular = useMutation({
        mutationFn: mutationAddFn,
    })

    //// deleteExtraCurricular
    const deleteExtraCurricular = useMutation({
        mutationFn: mutationDeleteFn,
    })

    useAutoSignOutOn401([
        getExtraCurricular.error,
        postExtraCurricular.error,
        deleteExtraCurricular.error,
    ])

    return {
        getExtraCurricular,
        postExtraCurricular,
        deleteExtraCurricular,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
