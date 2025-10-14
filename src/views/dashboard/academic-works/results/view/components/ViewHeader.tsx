import { TagComp } from '@/components/my_components/TagComp'
import { Button, Dialog, Select } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue } from 'jotai'
import React, { useEffect } from 'react'
import { IoMdAdd } from 'react-icons/io'
import {
    assessOptions,
    assessOptions2,
    assessOptions3,
    periodOptions,
    termOptions,
} from '../util/constant'
import {
    ptsModalAtom,
    ptsValuesAtom,
    scoreSettingsAtom,
    tagValuesAtom,
} from '../util/store'
import { useView } from '../util/useView'
// import { TagComp } from './TagComp'

const ViewHeader: React.FC = () => {
    // const user = useSessionUser((state) => state.user)

    const { user, isPreSchool, mergedClass } = useDesignation()

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const {
        getClasses: { data: classes },
        getPreschoolClasses: { data: preschoolClasses },
        getCurrentAcademicPeriod: { data: currentAcademicPeriod },
        getAcademicPeriod: { data: academicPeriods },
        isAdminPrincipal,
    } = useView()

    const allClasses = isPreSchool ? preschoolClasses : classes

    const [ptsModal, setPtsModal] = useAtom(ptsModalAtom)
    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)
    const [tagValues, setTagValues] = useAtom(tagValuesAtom)

    const maxScore =
        scoreSettings?.is_default === 1
            ? 40
            : scoreSettings?.is_default === 0 &&
                tagValues?.assessment?.value === 'First Assessment'
              ? scoreSettings?.segments[0]
              : tagValues?.assessment?.value === 'Second Assessment'
                ? scoreSettings?.segments[1]
                : tagValues?.assessment?.value === 'Third Assessment'
                  ? scoreSettings?.segments[2]
                  : tagValues?.assessment?.value === 'Fourth Assessment'
                    ? scoreSettings?.segments[3]
                    : 40

    const classN = mergedClass
    // const classN = user?.class_assigned ? user?.class_assigned : user.class

    const selectOptions =
        scoreSettings?.segments?.length === 5
            ? assessOptions3
            : scoreSettings?.segments?.length === 4
              ? assessOptions2
              : assessOptions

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
    // console.log({ classes, scoreSettings, selectOptions, ptsValues })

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
                            Array.isArray(scoreSettings?.segments) &&
                            scoreSettings?.segments?.length > 2 && (
                                <TagComp
                                    value={`${tagValues.assessment?.label} - (${maxScore}Mks)`}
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
                <h5 className="mb-[10px] ">Select Parameters </h5>
                <div className="py-[10px]  border-t">
                    {isAdminPrincipal && (
                        <div className="mb-[10px] ">
                            <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                Class
                            </p>
                            <Select
                                isSearchable={false}
                                placeholder="Select Class"
                                options={allClasses}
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
                    <div className="mb-[10px] ">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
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
                    <div className="mb-[10px] ">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Term
                        </p>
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
                    <div className="mb-[10px] ">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Period
                        </p>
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
                        scoreSettings?.segments &&
                        scoreSettings?.segments?.length > 2 && (
                            <div>
                                <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                    Assessment{' '}
                                    <span className="text-[12px]">
                                        ({scoreSettings?.label})
                                    </span>
                                </p>
                                <Select
                                    menuPlacement="top"
                                    isSearchable={false}
                                    placeholder="Select Assessment"
                                    options={selectOptions}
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
                <div className="text-right mt-[10px] ">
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
                            ptsValues?.period === null ||
                            ptsValues?.term === null ||
                            ptsValues?.session === null ||
                            Boolean(
                                ptsValues.period?.value === 'First Half' &&
                                    scoreSettings?.segments &&
                                    scoreSettings?.segments?.length > 2 &&
                                    ptsValues?.assessment === null,
                            )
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
