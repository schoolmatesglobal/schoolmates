import { Button, Card, Select } from '@/components/ui'
import { useAtom } from 'jotai'
import React, { useState } from 'react'
import {
    selectedWeekAtom,
    selectedSubjectAtom,
    selectedTypeAtom,
} from './util/store'
import { useCreate } from './util/useCreate'
import { HiPlus } from 'react-icons/hi'
import { TagComp } from '@/components/my_components/TagComp'
import { IoSettingsOutline } from 'react-icons/io5'

const CbtCreate = () => {
    const [selectedWeek, setSelectedWeek] = useAtom(selectedWeekAtom)
    const [selectedSubject, setSelectedSubject] = useAtom(selectedSubjectAtom)
    const [selectedType, setSelectedType] = useAtom(selectedTypeAtom)
    const [triggerObjectiveAdd, setTriggerObjectiveAdd] = useState(false)
    const [triggerObjectiveAdd2, setTriggerObjectiveAdd2] = useState(false)
    const [triggerTheoryAdd, setTriggerTheoryAdd] = useState(false)

    const {
        getSubjects: { data: allSubjects, isLoading: isLoadingAllSubjects },
        getSubjectByClass: { data: subjects, isLoading: isLoadingSubjects },
        currentAcademicPeriod,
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
        // { value: 'theory', label: 'Theory' },
    ]

    console.log({
        selectedWeek,
        selectedType,
        selectedSubject,
        subjects,
        allSubjects,
        newSubjects,
        currentAcademicPeriod,
        // user,
    })

    return (
        <div className="flex flex-col gap-4 min-h-[calc(100vh-200px)]">
            <Card className="p-0 flex-1 flex flex-col">
                <div className="flex items-center gap-[10px] mb-[20px]">
                    {' '}
                    <TagComp
                        value={currentAcademicPeriod?.period || ''}
                        defaultValue="Period"
                        state="Default"
                    />
                    <TagComp
                        value={currentAcademicPeriod?.term || ''}
                        defaultValue="Term"
                        state="Default"
                    />
                    <TagComp
                        value={currentAcademicPeriod?.session || ''}
                        defaultValue="Session"
                        state="Default"
                    />
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-[1] grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Week Select */}
                        {/* <div className="w-full">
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
                        </div> */}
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
                                CBT Type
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

                    {/* Cbt settings */}
                    <div className="w-full lg:w-fit">
                        <label className="block text-sm  text-white font-medium text-gray-700 mb-2">
                            CBT Settings
                        </label>
                        <Button
                            variant="solid"
                            size="md"
                            icon={<IoSettingsOutline />}
                            disabled={
                                !selectedWeek ||
                                !selectedSubject ||
                                !selectedType
                            }
                            className="w-full lg:w-auto"
                            onClick={() => {
                                if (selectedType === 'objective') {
                                    // Trigger objective question addition
                                    setTriggerObjectiveAdd2(true)
                                } else if (selectedType === 'theory') {
                                    // Trigger theory question addition
                                    setTriggerTheoryAdd(true)
                                }
                            }}
                        >
                            CBT Settings
                        </Button>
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
            </Card>
        </div>
    )
}

export default CbtCreate
