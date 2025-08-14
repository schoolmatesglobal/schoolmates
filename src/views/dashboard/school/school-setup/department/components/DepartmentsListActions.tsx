import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'

const DepartmentsListActions = () => {
    const navigate = useNavigate()

    return (
        <div className="flex items-center gap-2">
            <Button
                variant="solid"
                icon={<TbPlus className="text-xl" />}
                onClick={() =>
                    navigate(
                        '/school/school-setup/department/department-create',
                    )
                }
            >
                Add Department
            </Button>
        </div>
    )
}

export default DepartmentsListActions
