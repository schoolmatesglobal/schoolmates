import { Button } from '@/components/ui'
import React from 'react'
import { TbPlus } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'

const ExtraCurricularActions = () => {
    const navigate = useNavigate()

    return (
        <div className="flex flex-col md:flex-row gap-3">
            <Button
                variant="solid"
                icon={<TbPlus className="text-xl" />}
                onClick={() => navigate('/school/academic-setup/extra-curricular/extra-curricular-create')}
            >
                Create
            </Button>
        </div>
    )
}

export default ExtraCurricularActions
