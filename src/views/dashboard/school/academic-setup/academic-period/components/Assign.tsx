'use client'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Button, Select } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { periodOptions, termOptions } from '../util/constant'
import { ptsValuesAtom } from '../util/store'
import { useAcademicPeriod } from '../util/useAcademicPeriod'

const Assign = () => {
    const {
        getCurrentAcademicPeriod: {
            data: currentAcademicPeriod,
            isFetching: isFetchingAcademicPeriod,
            refetch: refetchCurrentAcademicPeriod,
        },
        addCurrentAcademicPeriod: {
            mutate: mutateAddCurrentAcademicPeriod,
            isPending: isPendingAddCurrentAcademicPeriod,
            // error: errorAddCurrentAcademicPeriod,
        },
        getAcademicPeriod: { data: academicPeriods },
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
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onError: (error: any) => {
                    console.log({
                        error:
                            error?.response?.data?.message ||
                            error?.message ||
                            'Unknown error occurred',
                    })

                    const errorRsp =
                        error?.response?.data?.message ||
                        error?.message ||
                        'Unknown error occurred'

                    toastUtil(
                        `${errorRsp === "Academic period doesn't exist!" ? 'Warning' : 'Error'}`,
                        `${errorRsp === "Academic period doesn't exist!" ? errorRsp : 'Academic period update failed'}`,
                        // 'Academic period update failed',
                        `${errorRsp === "Academic period doesn't exist!" ? 'warning' : 'danger'}`,
                        // 'danger',
                    )
                },
            },
        )
    }

    console.log({
        academicPeriods,
        currentAcademicPeriod,
    })

    return (
        <div>
            {' '}
            {/* Content */}
            <div className="w-full border-t flex items-center justify-center py-[10px] md:py-[20px]">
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
        </div>
    )
}

export default Assign
