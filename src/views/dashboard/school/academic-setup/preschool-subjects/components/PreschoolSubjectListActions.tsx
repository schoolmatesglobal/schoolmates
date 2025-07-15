import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'
import { useState } from 'react'
import PreschoolSubjectModal from './PreschoolSubjectModal'
import { useSubjects } from '../util/useSubjects'
import { toastUtil } from '@/utils/toastUtil'

const PreschoolSubjectListActions = () => {
    const [modalOpen, setModalOpen] = useState(false)
    const { postSubject } = useSubjects()

    const handleCreate = (data: {
        name: string
        category: string
        topics: string[]
    }) => {
        postSubject.mutate(
            {
                name: data.name,
                category: data.category,
                topics: data.topics,
            },
            {
                onSuccess: () => {
                    toastUtil(
                        'Preschool Subject Created',
                        'Preschool subject created successfully',
                        'success',
                    )
                    setModalOpen(false)
                },
                onError: () => {
                    toastUtil(
                        'Preschool Subject Not Created',
                        'Preschool subject creation failed',
                        'danger',
                    )
                },
            },
        )
    }

    return (
        <div className="flex flex-col md:flex-row gap-3">
            <Button
                variant="solid"
                icon={<TbPlus className="text-xl" />}
                onClick={() => setModalOpen(true)}
            >
                Create
            </Button>
            <PreschoolSubjectModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSubmit={handleCreate}
                mode="create"
            />
        </div>
    )
}

export default PreschoolSubjectListActions
