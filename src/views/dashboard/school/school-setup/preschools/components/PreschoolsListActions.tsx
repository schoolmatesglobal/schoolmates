import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'

const PreschoolsListActions = () => {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col md:flex-row gap-3">
            <Button
                variant="solid"
                icon={<TbPlus className="text-xl" />}
                onClick={() =>
                    navigate('/school/school-setup/preschools/class-create')
                }
            >
                Create
            </Button>
        </div>
    )
}

export default PreschoolsListActions
