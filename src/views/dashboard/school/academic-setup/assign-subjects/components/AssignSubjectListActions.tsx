import { Button, Select } from '@/components/ui'
import React from 'react'
import { TbPlus } from 'react-icons/tb'
import { useAssignSubjects } from '../util/useAssignSubjects'

const AssignSubjectListActions = ({
    selectedClass,
    setSelectedClass,
    setAssignDialogOpen,
    assignDisabled,
}) => {
    const { getAssignClasses } = useAssignSubjects()
    const classes = getAssignClasses.data?.classList || []
    const classOptions = classes.map((c) => ({
        value: c.id,
        label: c.class_name,
    }))
    // .sort((a, b) => a.label.localeCompare(b.label))

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 w-full">
            <div className="w-full md:w-1/4">
                <Select
                    value={classOptions.find(
                        (opt) => opt.value === selectedClass,
                    )}
                    options={classOptions}
                    placeholder="Select Class"
                    isSearchable={false}
                    size="md"
                    onChange={(option) => setSelectedClass(option?.value)}
                />
            </div>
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

export default AssignSubjectListActions
