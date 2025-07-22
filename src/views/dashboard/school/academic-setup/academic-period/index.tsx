import { Button, Card, Select } from '@/components/ui'
import { useAtom } from 'jotai'
import React, { useEffect } from 'react'
import { ptsValuesAtom, settingsAtom } from './util/store'

import { PeriodRadio } from './components/PeriodRadio'
import { periodOptions, sessionOptions, termOptions } from './util/constant'
import { useAcademicPeriod } from './util/useAcademicPeriod'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { toastUtil } from '@/utils/toastUtil'
// import { CustomRadio } from '../score-settings/components/CustomRadio'
// import { PeriodRadio } from './components/PeriodRadio'

const AcademicPeriodPage = () => {
    // const [settings, setSettings] = useAtom(settingsAtom)

    const {
        getCurrentAcademicPeriod: {
            data: academicPeriod,
            isFetching: isFetchingAcademicPeriod,
            refetch: refetchCurrentAcademicPeriod,
        },
        addCurrentAcademicPeriod: {
            mutate: mutateAddCurrentAcademicPeriod,
            isPending: isPendingAddCurrentAcademicPeriod,
        },
    } = useAcademicPeriod()

    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom)

    const allLoading = isFetchingAcademicPeriod

    const handleSave = () => {
        mutateAddCurrentAcademicPeriod(
            {
                period: ptsValues?.period?.value,
                term: ptsValues?.term?.value,
                session: ptsValues?.session?.value,
            },
            {
                onSuccess: () => {
                    refetchCurrentAcademicPeriod()
                    toastUtil(
                        'Academic Period Updated',
                        'Academic period is updated successfully',
                        'success',
                    )
                },
                onError: (error) => {
                    console.log(error)
                    toastUtil(
                        'Error',
                        'Academic period update failed',
                        'danger',
                    )
                },
            },
        )
    }

    useEffect(() => {
        setPtsValues({
            ...ptsValues,
            period: {
                value: academicPeriod?.period,
                label: academicPeriod?.period,
            },
            term: {
                value: academicPeriod?.term,
                label: academicPeriod?.term,
            },
            session: {
                value: academicPeriod?.session,
                label: academicPeriod?.session,
            },
        })
    }, [academicPeriod])

    console.log({
        academicPeriod,
        ptsValues,
    })

    return (
        <div>
            <Card>
                {/* Header */}
                {/* <div className="flex items-center space-x-[20px] pb-[20px]">
                    <PeriodRadio
                        id="1"
                        settings={settings}
                        setSettings={setSettings}
                        title="Create"
                        // loading={loading}
                    />
                    <PeriodRadio
                        id="2"
                        settings={settings}
                        setSettings={setSettings}
                        title="Assign"
                        // loading={loading}
                    />
                </div> */}

                {/* Content */}
                <div className="w-full flex items-center justify-center py-[10px] md:py-[20px]">
                    <div className=" w-full md:max-w-[500px] flex flex-col items-center justify-center space-y-[20px]">
                        {/* Period */}
                        <div className="w-full">
                            <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                Period
                            </p>
                            <InputWithSkeleton loading={allLoading}>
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
                            </InputWithSkeleton>
                        </div>
                        {/* Term */}
                        <div className="w-full">
                            <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                Term
                            </p>

                            <InputWithSkeleton loading={allLoading}>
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
                            </InputWithSkeleton>
                        </div>
                        {/* Session */}
                        <div className="w-full">
                            <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                                Session
                            </p>

                            <InputWithSkeleton loading={allLoading}>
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
                            </InputWithSkeleton>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className="w-full mt-[20px] mb-[20px] flex justify-center">
                    <Button
                        variant="solid"
                        loading={isPendingAddCurrentAcademicPeriod}
                        disabled={
                            !ptsValues?.period?.value ||
                            !ptsValues?.term?.value ||
                            !ptsValues?.session?.value ||
                            allLoading
                        }
                        className="w-full md:w-auto min-w-[200px]"
                        onClick={handleSave}
                    >
                        Save Setting
                    </Button>
                </div>
            </Card>
        </div>
    )
}

export default AcademicPeriodPage
