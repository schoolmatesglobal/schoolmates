import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'

const AssignPreschoolSubjectListActions = ({
    assignDisabled,
    setAssignDialogOpen,
}: {
    assignDisabled: boolean
    setAssignDialogOpen: (open: boolean) => void
}) => {
    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full">
            {/* No class select for preschool, but keep layout */}
            <div className="w-full md:w-auto justify-end hidden md:flex">
                <Button
                    variant="solid"
                    icon={<TbPlus className="text-xl" />}
                    className="w-full md:w-auto"
                    disabled={assignDisabled}
                    onClick={() => setAssignDialogOpen(true)}
                >
                    Assign
                </Button>
            </div>
        </div>
    )
}

export default AssignPreschoolSubjectListActions
