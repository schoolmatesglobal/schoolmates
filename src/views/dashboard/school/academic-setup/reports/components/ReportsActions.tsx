import { Button } from '@/components/ui'
import { useMemo } from 'react'
import { TbPlus } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useReports } from '../util/useReports'

const ReportsActions = () => {
    const navigate = useNavigate()

    const {
        getSkills: {
            data: skillData,
            // isFetching: fetchingSkills,
            // refetch: refetchSkills,
        },
        // tableData,
        // setTableData,
        // filterValue,
    } = useReports()

    const check = useMemo(() => {
        return (
            skillData?.skillsList?.some(
                (sk) =>
                    sk.report_type?.toLowerCase() === 'psychomotor performance',
            ) &&
            skillData?.skillsList?.some(
                (sk) => sk.report_type?.toLowerCase() === 'pupil report',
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
                onClick={() => navigate('/school/academic-setup/reports/reports-create')}
            >
                Create
            </Button>
        </div>
    )
}

export default ReportsActions
