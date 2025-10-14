import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Select } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom } from 'jotai'
import React, { useEffect } from 'react'
import { IoMdAdd } from 'react-icons/io'
import { termOptions } from '../util/constant'
import { ptsModalAtom, ptsValuesAtom, tagValuesAtom } from '../util/store'
import { useBroadSheet } from '../util/useBroadSheet'

const ViewHeader: React.FC = () => {
    // const user = useSessionUser((state) => state.user)

    const {
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
        getAcademicPeriod: { data: academicPeriods },
        getClasses: { data: classes,  },
        isAdminPrincipal,
    } = useBroadSheet()

    const { user, mergedClass } = useDesignation()

    const [ptsModal, setPtsModal] = useAtom(ptsModalAtom)
    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)
    const [tagValues, setTagValues] = useAtom(tagValuesAtom)

    const classN = mergedClass

    useEffect(() => {
        setPtsValues({
            ...ptsValues,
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
        academicPeriods,
        currentAcademicPeriod,
    })

    // console.log({ classN, isAdminPrincipal })

    return (
        <div>
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    <h3 className="mb-[5px]">View Broad Sheet</h3>
                    <div className="flex items-center gap-[10px] flex-wrap">
                        <TagComp
                            value={toSentenceCase(user?.campus)}
                            defaultValue="Campus"
                            state="Default"
                        />
                        <TagComp
                            value={
                                isAdminPrincipal
                                    ? tagValues.class?.label
                                    : toSentenceCase(classN)
                            }
                            defaultValue="Class"
                            state="Default"
                        />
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
                        {/* <TagComp
                            value={tagValues.period?.label}
                            defaultValue="Period"
                            state="Default"
                        /> */}
                    </div>
                </div>
                <div className="flex items-center">
                    <Button
                        size="md"
                        variant="default"
                        icon={<IoMdAdd />}
                        onClick={() => setPtsModal(true)}
                    >
                        Select
                    </Button>
                </div>
            </div>

            <Dialog
                shouldCloseOnOverlayClick={false}
                shouldCloseOnEsc={false}
                isOpen={ptsModal}
                onClose={() => setPtsModal(false)}
            >
                <h5 className="mb-[10px] md:mb-[15px]">Select Parameters </h5>
                <div className="py-[10px] md:py-[20px] border-t ">
                    {isAdminPrincipal && (
                        <div className="mb-[10px] md:mb-[20px]">
                            <p className="text-[15px] mb-[10px] px-[5px]">
                                Class
                            </p>
                            <Select
                                isSearchable={false}
                                placeholder="Select Class"
                                options={classes}
                                value={ptsValues.class}
                                onChange={(value) =>
                                    setPtsValues({
                                        ...ptsValues,
                                        class: value,
                                    })
                                }
                            />
                        </div>
                    )}
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">
                            Session
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Session"
                            options={academicPeriods ?? []}
                            // options={sessionOptions}
                            value={ptsValues.session}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    session: value,
                                })
                            }
                        />
                    </div>
                    <div className="mb-[10px] md:mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">Term</p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Term"
                            options={termOptions}
                            value={ptsValues.term}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    term: value,
                                })
                            }
                        />
                    </div>
                </div>
                <div className="text-right mt-[10px] md:mt-[20px]">
                    <Button
                        className="ltr:mr-2 rtl:ml-2"
                        variant="plain"
                        onClick={() => {
                            setPtsModal(false)
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="solid"
                        disabled={
                            (isAdminPrincipal && ptsValues?.class === null) ||
                            ptsValues?.term === null ||
                            ptsValues?.session === null
                        }
                        onClick={() => {
                            setTagValues({
                                // period: ptsValues?.period,
                                term: ptsValues?.term,
                                session: ptsValues?.session,
                                class: ptsValues?.class,
                                // assessment: ptsValues?.assessment,
                            })
                            setPtsModal(false)
                        }}
                    >
                        Continue
                    </Button>
                </div>
            </Dialog>
        </div>
    )
}

export default ViewHeader
