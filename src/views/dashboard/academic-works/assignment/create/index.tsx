import { useState } from 'react'
import { Button, Card, Select } from '@/components/ui'
import { useAtom } from 'jotai'
import { HiPlus } from 'react-icons/hi'
import ObjectiveQuestions from './components/ObjectiveQuestions'
import TheoryQuestions from './components/TheoryQuestions'
import {
    selectedSubjectAtom,
    selectedTypeAtom,
    selectedWeekAtom,
} from './util/store'
import { useCreate } from './util/useCreate'

const AssignmentCreate = () => {
    const [selectedWeek, setSelectedWeek] = useAtom(selectedWeekAtom)
    const [selectedSubject, setSelectedSubject] = useAtom(selectedSubjectAtom)
    const [selectedType, setSelectedType] = useAtom(selectedTypeAtom)
    const [triggerObjectiveAdd, setTriggerObjectiveAdd] = useState(false)
    const [triggerTheoryAdd, setTriggerTheoryAdd] = useState(false)

    const {
        getSubjects: { data: allSubjects, isLoading: isLoadingAllSubjects },
        getSubjectByClass: { data: subjects, isLoading: isLoadingSubjects },
     
    } = useCreate()

    const newSubjects =
        subjects?.map((itm) => {
            const val = allSubjects?.subjectList?.find(
                (as) => as.subject === itm.label,
            )
            return {
                value: val?.id,
                label: val?.subject,
            }
        }) || []

    const allLoading = isLoadingAllSubjects || isLoadingSubjects

    // Week options (Week 1 to Week 13)
    const weekOptions = Array.from({ length: 13 }, (_, i) => ({
        value: `week ${i + 1}`,
        label: `Week ${i + 1}`,
    }))

    // Assignment type options
    const assignmentTypeOptions = [
        { value: 'objective', label: 'Objective' },
        { value: 'theory', label: 'Theory' },
    ]

    console.log({
        selectedWeek,
        selectedType,
        selectedSubject,
        subjects,
        allSubjects,
        newSubjects,
        // user,
    })

    return (
        <div className="flex flex-col gap-4 min-h-[calc(100vh-200px)]">
            <Card className="p-0 flex-1 flex flex-col">
                {/* Responsive row layout for large screens, stacked for smaller screens */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-[1] grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Week Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Week
                            </label>
                            <Select
                                isSearchable={false}
                                placeholder="Select Week"
                                options={weekOptions}
                                value={weekOptions.find(
                                    (option) => option.value === selectedWeek,
                                )}
                                onChange={(option) =>
                                    setSelectedWeek(option?.value || '')
                                }
                            />
                        </div>
                        {/* Subject Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Subject
                            </label>
                            <Select
                                isSearchable={false}
                                placeholder="Select Subject"
                                options={newSubjects || []}
                                value={newSubjects?.find(
                                    (option) =>
                                        option.value === selectedSubject,
                                )}
                                isLoading={allLoading}
                                onChange={(option) =>
                                    setSelectedSubject(option?.value || '')
                                }
                            />
                        </div>
                        {/* Assignment Type Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Assignment Type
                            </label>
                            <Select
                                isSearchable={false}
                                placeholder="Select Type"
                                options={assignmentTypeOptions}
                                value={assignmentTypeOptions.find(
                                    (option) => option.value === selectedType,
                                )}
                                onChange={(option) =>
                                    setSelectedType(option?.value || '')
                                }
                            />
                        </div>
                    </div>

                    {/* Add Question Button */}
                    <div className="w-full lg:w-fit">
                        <label className="block text-sm  text-white font-medium text-gray-700 mb-2">
                            Submit button
                        </label>
                        <Button
                            variant="solid"
                            size="md"
                            icon={<HiPlus />}
                            disabled={
                                !selectedWeek ||
                                !selectedSubject ||
                                !selectedType
                            }
                            className="w-full lg:w-auto"
                            onClick={() => {
                                if (selectedType === 'objective') {
                                    // Trigger objective question addition
                                    setTriggerObjectiveAdd(true)
                                } else if (selectedType === 'theory') {
                                    // Trigger theory question addition
                                    setTriggerTheoryAdd(true)
                                }
                            }}
                        >
                            Add Question
                        </Button>
                    </div>
                </div>

                {/* Conditional rendering based on assignment type */}
                {selectedType === 'objective' && (
                    <ObjectiveQuestions
                        selectedWeek={selectedWeek}
                        selectedSubject={selectedSubject}
                        selectedType={selectedType}
                        weekOptions={weekOptions}
                        triggerAdd={triggerObjectiveAdd}
                        onTriggerReset={() => setTriggerObjectiveAdd(false)}
                    />
                )}

                {selectedType === 'theory' && (
                    <TheoryQuestions
                        selectedWeek={selectedWeek}
                        selectedSubject={selectedSubject}
                        selectedType={selectedType}
                        weekOptions={weekOptions}
                        triggerAdd={triggerTheoryAdd}
                        onTriggerReset={() => setTriggerTheoryAdd(false)}
                    />
                )}

                {/* Default state when no assignment type is selected */}
                {!selectedType && (
                    <div className="flex-1 min-h-[300px] py-6">
                        <div className="flex flex-col items-center justify-center h-full py-16">
                            <div className="text-center">
                                <h3 className="text-xl font-medium text-gray-700">
                                    Select Assignment Type
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Choose an assignment type to get started
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default AssignmentCreate
