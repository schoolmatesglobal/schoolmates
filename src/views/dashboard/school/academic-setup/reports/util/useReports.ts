import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useReportsStore } from './reportsStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useReports = () => {
    const apiServices = new APIServices()

    const {
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        skillType,
        setSkillType,
        skillAttributes,
        setSkillAttributes,
    } = useReportsStore((state) => state)

    const user = useSessionUser((state) => state.user)

    /// getSkills
    const getSkills = useQuery({
        ...queryOptions,
        queryKey: ['GET_RESULT_REPORTS'],
        queryFn: () => apiServices.getReports(),
        // enabled: !user?.is_preschool,
        select(data) {
            const gsk = data.data?.map((gs) => {
                return {
                    report_type: gs?.attributes?.report_type,
                    attribute: gs?.attributes?.attribute,
                    id: String(gs.id),
                }
            })

            const sorted = sortArray(gsk, 'id', 'asc', 'number')?.map(
                (st, i) => {
                    return {
                        ...st,
                        new_id: i + 1,
                    }
                },
            )

            const filteredSkills = (id?: string) => {
                return gsk?.find((g) => g.id === id)
            }

            console.log({
                gskData: data,
                // filteredSkills,
                gsk,
                sorted,
            })

            return {
                filteredSkills,
                skillsList: sorted,
            }
        },
    })

    //// postSkills
    const postSkills = useMutation({
        mutationFn: apiServices.postReport,
    })

    //// deleteSkills
    const deleteSkills = useMutation({
        mutationFn: apiServices.deleteReport,
    })

    //// editeSkills
    const editSkill = useMutation({
        mutationFn: apiServices.editReport,
    })

    useAutoSignOutOn401([
        getSkills.error,
        editSkill.error,
        deleteSkills.error,
        postSkills.error,
    ])

    return {
        getSkills,
        postSkills,
        deleteSkills,
        editSkill,
        // getExtraCurricular,
        // postExtraCurricular,
        // deleteExtraCurricular,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        skillType,
        setSkillType,
        skillAttributes,
        setSkillAttributes,
        user,
    }
}
