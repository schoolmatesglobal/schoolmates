import { AdaptiveCard, Container } from '@/components/shared'
import AssignSubjectListActions from './components/AssignSubjectListActions'
// import AssignSubjectListTable from './components/AssignSubjectListTable'
import React, { useState, useRef } from 'react'
import { AssignSubjectListTable } from './components'
import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'

const AssignSubjectsPage = () => {
    const [selectedClass, setSelectedClass] = useState(null)
    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
    const [assignDialogOpen, setAssignDialogOpen] = useState(false)
    const assignTriggerRef = useRef(null)
    const assignDisabled = !selectedClass || !selectedSubjects.length

    console.log({
        selectedSubjects,
    })

    return (
        <div>
            <Container>
                <AdaptiveCard>
                    <div className="flex flex-col gap-4">
                        <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                            <AssignSubjectListActions
                                selectedClass={selectedClass}
                                setSelectedClass={setSelectedClass}
                                assignDisabled={assignDisabled}
                                // onAssign={handleAssignClick}
                                setAssignDialogOpen={setAssignDialogOpen}
                            />
                        </div>
                        <AssignSubjectListTable
                            selectedClass={selectedClass}
                            triggerAssign={assignTriggerRef}
                            selectedSubjects={selectedSubjects}
                            setSelectedSubjects={setSelectedSubjects}
                            assignDialogOpen={assignDialogOpen}
                            setAssignDialogOpen={setAssignDialogOpen}
                        />
                        {/* Mobile-only Assign button */}
                        <div className="flex md:hidden w-full justify-end">
                            <Button
                                variant="solid"
                                icon={<TbPlus className="text-xl" />}
                                className="w-full"
                                disabled={assignDisabled}
                                onClick={() => setAssignDialogOpen(true)}
                            >
                                Assign Subjects
                            </Button>
                        </div>
                    </div>
                </AdaptiveCard>
            </Container>
        </div>
    )
}

export default AssignSubjectsPage
