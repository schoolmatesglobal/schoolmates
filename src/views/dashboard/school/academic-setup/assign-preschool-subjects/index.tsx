import { AdaptiveCard, Container } from '@/components/shared'
import AssignPreschoolSubjectsHeader from './components/AssignPreschoolSubjectsHeader'
import AssignPreschoolSubjectListActions from './components/AssignPreschoolSubjectListActions'
import AssignPreschoolSubjectListTable from './components/AssignPreschoolSubjectListTable'
import { Button, Card } from '@/components/ui'
import { useAtomValue } from 'jotai'
import { assignPreschoolSubjectsTagValuesAtom } from './util/subjectStore'
import React, { useState } from 'react'
// import { Button } from '@/components/ui'
import { TbPlus } from 'react-icons/tb'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import { useSubjects } from './util/useSubjects'
import { toastUtil } from '@/utils/toastUtil'
// import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

const AssignPreschoolSubjectsPage = () => {
    const tagValues = useAtomValue(assignPreschoolSubjectsTagValuesAtom)
    // Add selection and dialog state
    const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])
    const [assignDialogOpen, setAssignDialogOpen] = useState(false) // For future assign dialog/modal
    // const assignTriggerRef = useRef(null)
    const assignDisabled = !selectedSubjects.length

    function joinAndLowercase(word1, word2, word3) {
        // Remove spaces and concatenate the words
        const joinedString = `${word1.replace(/\s/g, '')}${word2.replace(
            /\s/g,
            '',
        )}${word3.replace(/\s/g, '')}`

        // Convert the joined string to lowercase
        const lowercaseString = joinedString.toLowerCase()

        return lowercaseString
    }

    const {
        // getPreschoolSubjects: {
        //     // data: preschoolSubjects,
        //     // isFetching: preschoolSubjectsFetching,
        //     // refetch: refetchPreschoolSubjects,
        // },
        getPreschoolSubjectsByClass: {
            data: preschoolSubjectsByClass,
            // isFetching: preschoolSubjectsByClassFetching,
            refetch: refetchPreschoolSubjectsByClass,
        },
        postPreschoolSubjectByClass: {
            mutate: postPreschoolSubjectByClass,
            isPending: postPreschoolSubjectByClassPending,
        },
        getPreschools: { data: preschools },
        getPreschoolSubjects: { data: preschoolSubjects },
    } = useSubjects()

    const className =
        Array.isArray(preschoolSubjects) &&
        preschoolSubjects?.length > 0 &&
        preschoolSubjects[0]?.class

    const selectedPreschoolSubjects = preschoolSubjects
        ?.filter((item) => selectedSubjects?.includes(item?.topic))
        ?.map((st) => {
            return {
                // ...st,
                category: st?.category,
                id: joinAndLowercase(st?.subject, st?.category, st?.topic),
                name: st?.subject,
                topic: [
                    {
                        name: st?.topic,
                    },
                ],
            }
        })

    const classDetails =
        Array.isArray(preschools?.preschoolList) &&
        preschools?.preschoolList?.length > 0 &&
        preschools?.preschoolList.find((item) => item.name === className)

    // Option 1: State-driven error simulation for useAutoSignOutOn401
    // const [testErrors, setTestErrors] = useState<unknown[]>([])
    // useAutoSignOutOn401(testErrors)

    const handleConfirmAssign = () => {
        // console.log('Assigning subjects:', selectedSubjects)
        try {
            postPreschoolSubjectByClass(
                {
                    period: tagValues?.period?.value,
                    session: tagValues?.session?.value,
                    term: tagValues?.term?.value,
                    class_id: classDetails?.id,
                    class: classDetails?.name,
                    subjects: selectedPreschoolSubjects,
                },
                {
                    onSuccess: () => {
                        toastUtil(
                            'Success',
                            'Subjects assigned successfully',
                            'success',
                        )
                        refetchPreschoolSubjectsByClass()
                        setAssignDialogOpen(false)
                    },
                },
            )
            // console.log({
            //     period: tagValues?.period?.value,
            //     session: tagValues?.session?.value,
            //     term: tagValues?.term?.value,
            //     class_id: classDetails?.id ?? '',
            //     class: classDetails?.name ?? '',
            //     subjects: selectedPreschoolSubjects,
            // })
        } catch (error) {
            console.log(error)
        }
    }

    // TEST: Manual trigger for 401/429
    // const trigger401 = () => {
    //     const error401 = { response: { status: 401 } }
    //     setTestErrors([error401])
    // }
    // const trigger429 = () => {
    //     const error429 = { response: { status: 429 } }
    //     setTestErrors([error429])
    // }

    console.log({
        selectedSubjects,
        preschools,
        preschoolSubjects,
        className,
        classDetails,
        preschoolSubjectsByClass,
        selectedPreschoolSubjects,
    })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            {/* TEST BUTTONS: Remove in production */}
            {/* <div className="flex gap-2 mb-2">
                <Button variant="solid" color="red" onClick={trigger401}>
                    Trigger 401 Signout
                </Button>
                <Button variant="solid" color="orange" onClick={trigger429}>
                    Trigger 429 Signout
                </Button>
            </div> */}
            <Card>
                <AssignPreschoolSubjectsHeader />
            </Card>

            {/* No parameters warning */}
            {!tagValues?.period && (
                <Card>
                    <div className="min-h-[45vh] md:min-h-[60vh]">
                        {
                            <div className="w-full flex min-h-[45vh] md:min-h-[60vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/result_teacher.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}

            {tagValues?.period && (
                <Container>
                    <AdaptiveCard>
                        <div className="flex flex-col gap-4">
                            <div className="mb-3 flex flex-col md:flex-row md:items-center md:justify-end gap-2">
                                <AssignPreschoolSubjectListActions
                                    assignDisabled={assignDisabled}
                                    setAssignDialogOpen={setAssignDialogOpen}
                                />
                            </div>
                            <AssignPreschoolSubjectListTable
                                selectedSubjects={selectedSubjects}
                                setSelectedSubjects={setSelectedSubjects}
                                // assignDialogOpen={assignDialogOpen}
                                // setAssignDialogOpen={setAssignDialogOpen}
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
                            {/* Assign confirmation dialog/modal */}
                            <ConfirmDialog
                                isOpen={assignDialogOpen}
                                type="info"
                                title="Assign Subjects"
                                confirmButtonProps={{
                                    loading: postPreschoolSubjectByClassPending,
                                }}
                                onClose={() => setAssignDialogOpen(false)}
                                onRequestClose={() =>
                                    setAssignDialogOpen(false)
                                }
                                onCancel={() => setAssignDialogOpen(false)}
                                onConfirm={handleConfirmAssign}
                            >
                                <p>
                                    Are you sure you want to assign the selected
                                    subjects?
                                </p>
                                {/* <ul className="mt-2 ml-4 list-disc text-sm">
                                    {selectedSubjects.map((subj) => (
                                        <li key={subj}>{subj}</li>
                                    ))}
                                </ul> */}
                            </ConfirmDialog>
                        </div>
                    </AdaptiveCard>
                </Container>
            )}
        </div>
    )
}

export default AssignPreschoolSubjectsPage
