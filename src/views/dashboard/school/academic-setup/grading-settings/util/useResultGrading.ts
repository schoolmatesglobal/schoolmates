import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray, toSentenceCase } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
// import { sortArray } from './constant'
import { useResultGradingStore } from './resultGradingStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useResultGrading = () => {
    const apiServices = new APIServices()

    const { tableData, setTableData, filterValue, setFilterValue } =
        useResultGradingStore((state) => state)


    const user = useSessionUser((state) => state.user)

    ///// getScoreGrading
    const getScoreGrading = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCORE_GRADING'],
        queryFn: () => apiServices.getScoreGrading(),
        enabled: !user?.is_preschool,
        select(data) {
            const gsd = data.data?.map((gs) => {
                return {
                    ...gs?.attributes,
                    remark: toSentenceCase(gs?.attributes?.remark),
                    id: gs.id,
                }
            })

            const sorted = sortArray(gsd, 'score_from', 'asc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            const filteredGrade = (id?: string) => {
                return gsd?.find((g) => g.id === id)
            }
            console.log({
                gsdData: data,
                gsd,
                sorted,
            })

            return {
                filteredGrade,
                gradeList: sorted,
            }
        },
    })

    ///// updateGrade
    const updateGrading = useMutation({
        mutationFn: apiServices.updateGrading,
    })

    ///// postGrade
    const postGrading = useMutation({
        mutationFn: apiServices.postGrading,
    })

    ///// deleteGrade
    const deleteGrading = useMutation({
        mutationFn: apiServices.deleteGrading,
    })

    useAutoSignOutOn401([
        getScoreGrading.error,
        deleteGrading.error,
        postGrading.error,
        updateGrading.error
    ])

    return {
        updateGrading,
        postGrading,
        deleteGrading,
        getScoreGrading,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        // gradeList,
        // gradeListTotal,
    }
}
