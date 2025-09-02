import { Card, Select } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import {
    selectedStudentAtom,
    selectedSubjectAtom,
    selectedTypeAtom,
    selectedWeekAtom,
} from './util/store'

import { useSubmissions } from './util/useSubmissions'
import StudentRow from './StudentRow'
import StudentObjectiveSubmissions from './StudentObjectiveSubmissions'
import StudentTheorySubmissions from './StudentTheorySubmissions'
// import StudentTheorySubmissions from './StudentTheorySubmissions'

const AssignmentSubmissions = () => {
    const [selectedSubject, setSelectedSubject] = useAtom(selectedSubjectAtom)
    const [selectedType, setSelectedType] = useAtom(selectedTypeAtom)
    const [selectedWeek, setSelectedWeek] = useAtom(selectedWeekAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getSubjects: { data: allSubjects, isLoading: isLoadingAllSubjects },
        getSubjectByClass: { data: subjects, isLoading: isLoadingSubjects },
        getStudentsByClass: {
            data: studentsData,
            isLoading: isLoadingStudents,
        },
    } = useSubmissions()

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

    const assignmentTypeOptions = [
        { value: 'objective', label: 'Objective' },
        { value: 'theory', label: 'Theory' },
    ]

    // const subjects = subjectsData || []
    const students = studentsData || []

    // const isLoadingStudents = true

    console.log({
        selectedStudent,
        selectedSubject,
        selectedType,
        selectedWeek,
    })

    return (
        <div className="space-y-2 md:space-y-3">
            {/* Student Row */}
            <StudentRow students={students} isFetching={isLoadingStudents} />

            {/* Parameter Inputs */}
            <Card className="p-0 flex-1 flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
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

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                            Subject
                        </label>
                        <Select
                            isSearchable={false}
                            placeholder="Select Subject"
                            options={newSubjects || []}
                            value={newSubjects?.find(
                                (option) => option.value === selectedSubject,
                            )}
                            isLoading={allLoading}
                            onChange={(option) =>
                                setSelectedSubject(option?.value || '')
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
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

                {students?.length > 0 && selectedType === 'objective' && (
                    <StudentObjectiveSubmissions
                        selectedWeek={selectedWeek}
                        selectedSubject={selectedSubject}
                        selectedType={selectedType}
                    />
                )}

                {students?.length > 0 && selectedType === 'theory' && (
                    <StudentTheorySubmissions
                        selectedWeek={selectedWeek}
                        selectedSubject={selectedSubject}
                        selectedType={selectedType}
                    />
                )}

                {/* Default state when no assignment type is selected or questions not viewed */}
                {students?.length === 0 && (
                    <div className="flex-1 min-h-[300px] py-6">
                        <div className="flex flex-col items-center justify-center h-full py-16">
                            <div className="text-center">
                                <h3 className="text-xl font-medium text-gray-700">
                                    No Student Found
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Submission cannot be checked
                                </p>
                            </div>
                        </div>
                    </div>
                )}
                {!selectedType && students?.length > 0 && (
                    <div className="flex-1 min-h-[300px] py-6">
                        <div className="flex flex-col items-center justify-center h-full py-16">
                            <div className="text-center">
                                <h3 className="text-xl font-medium text-gray-700">
                                    {!selectedType
                                        ? 'Select Assignment Parameters'
                                        : 'Ready to View Questions'}
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    {!selectedType
                                        ? 'Choose week, subject, and assignment type to get started'
                                        : 'Click "View Questions" to start taking the assignment'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default AssignmentSubmissions
