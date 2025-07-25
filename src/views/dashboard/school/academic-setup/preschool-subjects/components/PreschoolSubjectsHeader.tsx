import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Select } from '@/components/ui'
import {
    periodOptions,
    termOptions
} from '@/views/dashboard/academic-works/results/compute/util/constant'
import { useAtom } from 'jotai'
import React, { useEffect } from 'react'
import {
    OptionState,
    preschoolSubjectsTagValuesAtom,
} from '../util/subjectStore'
import { useSubjects } from '../util/useSubjects'

// const defaultDialogState: OptionState = {
//     session: null,
//     term: null,
//     period: null,
//     class: null,
// }

const PreschoolSubjectsHeader: React.FC = () => {
    // const { isAdminPrincipal, isPreSchool } = useDesignation()
    // const { getPreschoolClasses } = useView()
    const {
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
        getAcademicPeriod: { data: academicPeriods },
    } = useSubjects()
    // const classOptions = getPreschoolClasses?.data || []

    const [dialogOpen, setDialogOpen] = React.useState(false)
    const [dialogValues, setDialogValues] = React.useState<OptionState>({
        session: null,
        term: null,
        period: null,
        class: null,
    })
    const [tagValues, setTagValues] = useAtom(preschoolSubjectsTagValuesAtom)

    // Sync dialog values with atom when opening
    // React.useEffect(() => {
    //     if (dialogOpen) setDialogValues(tagValues)
    // }, [dialogOpen])

    useEffect(() => {
        setDialogValues({
            ...dialogValues,
            period: {
                value: currentAcademicPeriod?.period,
                label: currentAcademicPeriod?.period,
            },
            term: {
                value: currentAcademicPeriod?.term,
                label: currentAcademicPeriod?.term,
            },
            session: {
                value: currentAcademicPeriod?.session,
                label: currentAcademicPeriod?.session,
            },
        })
    }, [currentAcademicPeriod])

    console.log({
        currentAcademicPeriod,
        academicPeriods,
        dialogValues,
    })

    return (
        <div className="mb-0">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    <h3 className="mb-[5px]">Preschool Subjects</h3>
                    <div className="flex items-center gap-[10px] flex-wrap">
                        {/* {isAdminPrincipal && (
                            <TagComp
                                value={
                                    dialogValues.class?.label ||
                                    tagValues.class?.label
                                }
                                defaultValue="Class"
                                state="Default"
                            />
                        )} */}
                        <TagComp
                            value={tagValues.session?.label}
                            defaultValue="Session"
                            state="Default"
                        />
                        <TagComp
                            value={tagValues.term?.label}
                            defaultValue="Term"
                            state="Default"
                        />
                        <TagComp
                            value={tagValues.period?.label}
                            defaultValue="Period"
                            state="Default"
                        />
                    </div>
                </div>
                <div className="flex items-center">
                    <Button
                        size="md"
                        variant="default"
                        onClick={() => setDialogOpen(true)}
                    >
                        Select
                    </Button>
                </div>
            </div>
            <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={dialogOpen}
                onClose={() => setDialogOpen(false)}
            >
                <h5 className="mb-[10px] md:mb-[15px]">Select Parameters</h5>
                <div className="py-[10px] md:py-[20px] border-t">
                    {/* {isAdminPrincipal && (
                        <div className="mb-[10px] md:mb-[20px]">
                            <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                Class
                            </p>
                            <Select
                                isSearchable={false}
                                placeholder="Select Class"
                                options={classOptions}
                                value={dialogValues.class}
                                onChange={(value) =>
                                    setDialogValues((prev) => ({
                                        ...prev,
                                        class: value,
                                    }))
                                }
                            />
                        </div>
                    )} */}
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Session
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Session"
                            options={academicPeriods ?? []}
                            // options={sessionOptions}
                            value={dialogValues.session}
                            onChange={(value) =>
                                setDialogValues((prev) => ({
                                    ...prev,
                                    session: value,
                                }))
                            }
                        />
                    </div>
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Term
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Term"
                            options={termOptions}
                            value={dialogValues.term}
                            onChange={(value) =>
                                setDialogValues((prev) => ({
                                    ...prev,
                                    term: value,
                                }))
                            }
                        />
                    </div>
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Period
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Period"
                            options={periodOptions}
                            value={dialogValues.period}
                            onChange={(value) =>
                                setDialogValues((prev) => ({
                                    ...prev,
                                    period: value,
                                }))
                            }
                        />
                    </div>
                </div>
                <div className="text-right mt-[10px] md:mt-[20px]">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => setDialogOpen(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="solid"
                        disabled={
                            // (isAdminPrincipal && !dialogValues.class) ||
                            !dialogValues.session ||
                            !dialogValues.term ||
                            !dialogValues.period
                        }
                        onClick={() => {
                            setTagValues(dialogValues)
                            setDialogOpen(false)
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Dialog>
        </div>
    )
}

export default PreschoolSubjectsHeader
