import { Button, Dialog, Select } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import React from 'react'
import { IoMdAdd } from 'react-icons/io'
import {
    assessOptions,
    periodOptions,
    sessionOptions,
    termOptions,
} from '../util/constant'
import {
    ptsModalAtom,
    ptsValuesAtom,
    scoreTypeAtom,
    tagValuesAtom,
} from '../util/store'
import { TagComp } from '@/components/my_components/TagComp'
import { useView } from '../util/useView'
// import { TagComp } from './TagComp'

const ViewHeader: React.FC = () => {
    const user = useSessionUser((state) => state.user)

    const scoreType = useAtomValue(scoreTypeAtom)

    const {
        getClasses: { data: classes, isFetching: isFetchingClasses },
        isAdminPrincipal,
    } = useView()

    const [ptsModal, setPtsModal] = useAtom(ptsModalAtom)
    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)
    const [tagValues, setTagValues] = useAtom(tagValuesAtom)

    const classN = user?.class_assigned ? user?.class_assigned : user.class

    console.log({ classes })

    return (
        <div className="">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col">
                    <h3 className="mb-[5px]">View Result</h3>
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
                        <TagComp
                            value={tagValues.period?.label}
                            defaultValue="Period"
                            state="Default"
                        />
                        {tagValues.period?.value === 'First Half' &&
                            scoreType.has_two_assessment === 1 && (
                                <TagComp
                                    value={tagValues.assessment?.label}
                                    defaultValue="Assessment"
                                    state="Default"
                                />
                            )}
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
                <h5 className="mb-4">Select Parameters</h5>
                <div className="pt-[20px] border-t pb-[20px]">
                    {isAdminPrincipal && (
                        <div className="mb-[20px]">
                            <p className="text-[15px] mb-[10px] px-[5px]">
                                Class
                            </p>
                            <Select
                                isSearchable={false}
                                placeholder="Select Session"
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
                    <div className="mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">
                            Session
                        </p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Session"
                            options={sessionOptions}
                            value={ptsValues.session}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    session: value,
                                })
                            }
                        />
                    </div>
                    <div className="mb-[20px]">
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
                    <div className="mb-[20px]">
                        <p className="text-[15px] mb-[10px] px-[5px]">Period</p>
                        <Select
                            isSearchable={false}
                            placeholder="Select Period"
                            options={periodOptions}
                            value={ptsValues.period}
                            onChange={(value) =>
                                setPtsValues({
                                    ...ptsValues,
                                    period: value,
                                })
                            }
                        />
                    </div>
                    {ptsValues.period?.value === 'First Half' &&
                        scoreType?.has_two_assessment === 1 && (
                            <div>
                                <p className="text-[15px] mb-[10px] px-[5px]">
                                    Assessment
                                </p>
                                <Select
                                    // ref={periodRef}
                                    isSearchable={false}
                                    placeholder="Select Assessment"
                                    options={assessOptions}
                                    value={ptsValues.assessment}
                                    onChange={(value) =>
                                        setPtsValues({
                                            ...ptsValues,
                                            assessment: value,
                                        })
                                    }
                                />
                            </div>
                        )}
                </div>
                <div className="text-right mt-6">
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
                            isAdminPrincipal && ptsValues?.class === null ||
                            ptsValues?.period === null ||
                            ptsValues?.term === null ||
                            ptsValues?.session === null ||
                            (ptsValues.period?.value === 'First Half' &&
                                scoreType?.has_two_assessment === 1 &&
                                ptsValues?.assessment === null)
                        }
                        onClick={() => {
                            setTagValues({
                                period: ptsValues?.period,
                                term: ptsValues?.term,
                                session: ptsValues?.session,
                                assessment: ptsValues?.assessment,
                                class: ptsValues?.class,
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
