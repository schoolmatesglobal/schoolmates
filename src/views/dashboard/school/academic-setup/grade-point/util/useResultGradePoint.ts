import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray, toSentenceCase } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
// import { sortArray } from './constant'
import { useResultGradingStore } from './resultGradePointStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useResultGradePoint = () => {
    const apiServices = new APIServices()

    const { tableData, setTableData, filterValue, setFilterValue } =
        useResultGradingStore((state) => state)

    const user = useSessionUser((state) => state.user)

    ///// getScoreGrading
    const getGradePoint = useQuery({
        ...queryOptions,
        queryKey: ['GET_GRADE_POINT'],
        queryFn: () => apiServices.getGradePoints(),
        enabled: !user?.is_preschool,
        select(data) {
            const gsd = data.data?.map((gs) => {
                return {
                    ...gs,
                    remark: toSentenceCase(gs?.remark),
                }
            })

            const sorted = sortArray(gsd, 'max_mark', 'asc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            const filteredGrade = (id?: string) => {
                return gsd?.find((g) => Number(g.id) === Number(id))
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
    const updateGradePoint = useMutation({
        mutationFn: apiServices.updateGradePoint,
    })

    ///// postGrade
    const postGradePoint = useMutation({
        mutationFn: apiServices.postGradePoint,
    })

    ///// deleteGrade
    const deleteGradePoint = useMutation({
        mutationFn: apiServices.deleteGradePoint,
    })

    useAutoSignOutOn401([
        getGradePoint.error,
        deleteGradePoint.error,
        postGradePoint.error,
        updateGradePoint.error,
    ])

    return {
        updateGradePoint,
        postGradePoint,
        deleteGradePoint,
        getGradePoint,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        // gradeList,
        // gradeListTotal,
    }
}
