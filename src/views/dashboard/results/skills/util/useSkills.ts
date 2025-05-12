import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useSkillsStore } from './skillsStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useSkills = () => {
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
    } = useSkillsStore((state) => state)

    const user = useSessionUser((state) => state.user)

    /// getSkills
    const getSkills = useQuery({
        ...queryOptions,
        queryKey: ['GET_SKILLS'],
        queryFn: () => apiServices.getSkills(),
        enabled: !user?.is_preschool,
        select(data) {
            const gsk = data.data?.map((gs) => {
                return {
                    skill_type: gs?.attributes?.skill_type,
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
        mutationFn: apiServices.postSkill,
    })

    //// deleteSkills
    const deleteSkills = useMutation({
        mutationFn: apiServices.deleteSkill,
    })

    //// deleteSkills
    const editSkill = useMutation({
        mutationFn: apiServices.editSkill,
    })

    useAutoSignOutOn401([getSkills.error])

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
    }
}
