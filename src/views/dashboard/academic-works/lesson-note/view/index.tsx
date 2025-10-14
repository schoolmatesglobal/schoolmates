import { Card, Select } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import LessonNotes from './components/LessonNotes'
import {
    selectedClassAtom,
    selectedSessionAtom,
    selectedSubjectAtom,
    selectedTermAtom,
    selectedWeekAtom
} from './util/store'
import { useCreate } from './util/useCreate'

const CreateLessonNote = () => {
    
    const [selectedTerm, setSelectedTerm] = useAtom(selectedTermAtom)
    const [selectedSession, setSelectedSession] = useAtom(selectedSessionAtom)
    const [selectedWeek, setSelectedWeek] = useAtom(selectedWeekAtom)
    const [selectedSubject, setSelectedSubject] = useAtom(selectedSubjectAtom)
    const [selectedClass, setSelectedClass] = useAtom(selectedClassAtom)
    const [triggerLessonAdd, setTriggerLessonAdd] = useState(false)

    // const [lessonNoteData, setLessonNoteData] = useAtom(lessonNoteDataAtom)

    const { isPreSchool } = useDesignation()

    const {
        getClasses: { data: classes, isLoading: isLoadingClasses },
        getPreschoolClasses: {
            data: preschoolClasses,
            isLoading: isLoadingPreschoolClasses,
        },
        getAcademicPeriod: {
            data: academicPeriods,
            isLoading: isLoadingAcademicPeriods,
        },
        getSubjects: { data: allSubjects, isLoading: isLoadingAllSubjects },
        getSubjectByClass: { data: subjects, isLoading: isLoadingSubjects },
        getCurrentAcademicPeriod: {
            data: currentAcademicPeriod,
            isLoading: isLoadingCurrentAcademicPeriod,
        },
    } = useCreate()

    const allClasses = isPreSchool ? preschoolClasses : classes

    const classLoading = isPreSchool
        ? isLoadingPreschoolClasses
        : isLoadingClasses

    const newSubjects =
        allSubjects?.subjectList?.map((itm) => {
            return {
                value: itm?.id,
                label: itm?.subject,
            }
        }) || []
    // const newSubjects =
    //     subjects?.map((itm) => {
    //         const val = allSubjects?.subjectList?.find(
    //             (as) => as.subject === itm.label,
    //         )
    //         return {
    //             value: val?.id,
    //             label: val?.subject,
    //         }
    //     }) || []

    const allLoading = isLoadingAllSubjects || isLoadingSubjects

    // Week options (Week 1 to Week 13)
    const weekOptions = Array.from({ length: 13 }, (_, i) => ({
        value: `${i + 1}`,
        label: `Week ${i + 1}`,
    }))

    const termOptions = [
        { value: 'First Term', label: 'First Term' },
        { value: 'Second Term', label: 'Second Term' },
        { value: 'Third Term', label: 'Third Term' },
    ]

    useEffect(() => {
        if (currentAcademicPeriod) {
            setSelectedSession(currentAcademicPeriod?.session)
            setSelectedTerm(currentAcademicPeriod?.term)
        }
    }, [currentAcademicPeriod])

    console.log({
        selectedWeek,
        selectedSubject,
        selectedTerm,
        selectedSession,
        newSubjects,
        currentAcademicPeriod,
        allClasses,
        classes,
        preschoolClasses,
        subjects,
        allSubjects,
        selectedClass,
    })

    return (
        <div className="flex flex-col gap-4 min-h-[calc(100vh-200px)]">
            <Card className="p-0 flex-1 flex flex-col">
                {/* Responsive row layout for large screens, stacked for smaller screens */}
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-4">
                    <div className="flex-[1] grid grid-cols-1 md:grid-cols-5 gap-4">
                        {/* Session Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Session
                            </label>
                            <Select
                                isSearchable={false}
                                isLoading={
                                    isLoadingAcademicPeriods ||
                                    isLoadingCurrentAcademicPeriod
                                }
                                placeholder="Select Session"
                                options={academicPeriods ?? []}
                                className="whitespace-nowrap"
                                value={academicPeriods?.find(
                                    (option) =>
                                        option.value === selectedSession,
                                )}
                                onChange={(option) =>
                                    setSelectedSession(option?.value || '')
                                }
                            />
                        </div>
                        {/* Term Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Term
                            </label>
                            <Select
                                isSearchable={false}
                                isLoading={isLoadingCurrentAcademicPeriod}
                                placeholder="Select Term"
                                className="whitespace-nowrap"
                                options={termOptions}
                                value={termOptions.find(
                                    (option) => option.value === selectedTerm,
                                )}
                                onChange={(option) =>
                                    setSelectedTerm(option?.value || '')
                                }
                            />
                        </div>
                        {/* Week Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Week
                            </label>
                            <Select
                                isSearchable={false}
                                placeholder="Select Week"
                                className="whitespace-nowrap"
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
                                className="whitespace-nowrap"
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
                        {/* Class Select */}
                        <div className="w-full">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Class
                            </label>
                            <Select
                                isSearchable={false}
                                placeholder="Select Class"
                                className="whitespace-nowrap"
                                options={allClasses || []}
                                value={allClasses?.find(
                                    (option) => option.value === selectedClass,
                                )}
                                isLoading={classLoading}
                                onChange={(option) =>
                                    setSelectedClass(option?.value || '')
                                }
                            />
                        </div>
                    </div>
                </div>

                {/* <div className="w-full flex justify-center items-center mt-[20px]">
                    <p className="text-[13px] md:text-[15px] text-red-600 text-center">
                        NB: Lesson Note to be uploaded should be in PDF format
                    </p>
                </div> */}

                {selectedSession &&
                    selectedTerm &&
                    selectedWeek &&
                    selectedSubject && (
                        <LessonNotes
                            selectedWeek={selectedWeek}
                            selectedSession={selectedSession}
                            selectedTerm={selectedTerm}
                            selectedSubject={selectedSubject}
                            weekOptions={weekOptions}
                            subjects={newSubjects}
                            triggerAdd={triggerLessonAdd}
                            setTriggerAdd={setTriggerLessonAdd}
                            onTriggerReset={() => setTriggerLessonAdd(false)}
                        />
                    )}

                {/* Default state when no assignment type is selected */}
                {(!selectedSession ||
                    !selectedTerm ||
                    !selectedWeek ||
                    !selectedSubject) && (
                    <div className="flex-1 min-h-[300px] py-6">
                        <div className="flex flex-col items-center justify-center h-full py-16">
                            <div className="text-center">
                                <h3 className="text-xl font-medium text-gray-700">
                                    Select Parameters
                                </h3>
                                <p className="text-gray-500 mt-2">
                                    Select session, term, week, and subject to
                                    get started
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default CreateLessonNote
