import { Button } from '@/components/ui'
import React, { useMemo } from 'react'
import { TbPlus } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useSkills } from '../util/useSkills'

const SkillsActions = () => {
    const navigate = useNavigate()

    const {
        getSkills: {
            data: skillData,
            isFetching: fetchingSkills,
            refetch: refetchSkills,
        },
        tableData,
        setTableData,
        // filterValue,
    } = useSkills()

    const check = useMemo(() => {
        return (
            skillData?.skillsList?.some(
                (sk) => sk.skill_type?.toLowerCase() === 'psychomotor skills',
            ) &&
            skillData?.skillsList?.some(
                (sk) =>
                    sk.skill_type?.toLowerCase() === 'affective disposition',
            )
        )
    }, [skillData?.skillsList])

    console.log({ skillData, check })

    return (
        <div className="flex flex-col md:flex-row gap-3">
            <Button
                variant="solid"
                icon={<TbPlus className="text-xl" />}
                disabled={check}
                onClick={() => navigate('/results/skills-create')}
            >
                Create
            </Button>
        </div>
    )
}

export default SkillsActions
