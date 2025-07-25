'use client'
import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Button, Input, Select } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { useAtom } from 'jotai'
import { periodOptions, termOptions } from '../util/constant'
import { ptsValuesAtom2 } from '../util/store'
import { useAcademicPeriod } from '../util/useAcademicPeriod'

const Create = () => {
    const {
        getCurrentAcademicPeriod: { isFetching: isFetchingAcademicPeriod },
        getAcademicPeriod: { refetch: refetchAcademicPeriods },
        addAcademicPeriod: {
            mutate: mutateAddAcademicPeriod,
            isPending: isPendingAddAcademicPeriod,
        },
    } = useAcademicPeriod()

    const [ptsValues, setPtsValues] = useAtom(ptsValuesAtom2)

    const allLoading = isFetchingAcademicPeriod

    const handleCreate = () => {
        mutateAddAcademicPeriod(
            {
                period: ptsValues?.period?.value,
                term: ptsValues?.term?.value,
                session: ptsValues?.session?.value,
            },
            {
                onSuccess: () => {
                    refetchAcademicPeriods()
                    // refetchCurrentAcademicPeriod()
                    toastUtil(
                        'Academic Period Created',
                        'Academic period is created successfully',
                        'success',
                    )
                    setPtsValues({
                        ...ptsValues,
                        session: {
                            value: '',
                            label: '',
                        },
                    })
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onError: (error: any) => {
                    // console.log({
                    //     error:
                    //         error?.response?.data?.message ||
                    //         error?.message ||
                    //         'Unknown error occurred',
                    // })

                    const errorRsp =
                        error?.response?.data?.message ||
                        error?.message ||
                        'Unknown error occurred'

                    console.log({
                        errorRsp,
                    })
                    toastUtil(
                        `${errorRsp === 'Academic period already exists' ? 'Warning' : 'Error'}`,
                        `${errorRsp === 'Academic period already exists' ? errorRsp : 'Academic period creation failed'}`,
                        // 'Academic period update failed',
                        `${errorRsp === 'Academic period already exists' ? 'warning' : 'danger'}`,
                        // 'danger',
                    )
                    // toastUtil(
                    //     'Error',
                    //     'Academic period creation failed',
                    //     'danger',
                    // )
                },
            },
        )
    }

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
                            {/* <Select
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
                            /> */}
                            <Input
                                placeholder="Input Session (e.g 2024/2025)"
                                value={ptsValues?.session?.value as string}
                                onChange={(e) => {
                                    // Remove any spaces and validate format
                                    const value = e.target.value.replace(
                                        /\s/g,
                                        '',
                                    )

                                    // Only allow digits and forward slash
                                    const sanitizedValue = value.replace(
                                        /[^\d/]/g,
                                        '',
                                    )

                                    // Enforce YYYY/YYYY format
                                    if (sanitizedValue.length <= 9) {
                                        // Add forward slash after first 4 digits if not present
                                        let formattedValue = sanitizedValue
                                        if (
                                            sanitizedValue.length > 4 &&
                                            !sanitizedValue.includes('/')
                                        ) {
                                            formattedValue =
                                                sanitizedValue.slice(0, 4) +
                                                '/' +
                                                sanitizedValue.slice(4)
                                        }

                                        setPtsValues({
                                            ...ptsValues,
                                            session: {
                                                value: formattedValue,
                                                label: formattedValue,
                                            },
                                        })
                                    }
                                }}
                            />
                        </InputWithSkeleton>
                    </div>
                </div>
            </div>
            {/* Submit Button */}
            <div className="w-full mt-[20px] mb-[20px] flex justify-center">
                <Button
                    variant="solid"
                    loading={isPendingAddAcademicPeriod}
                    disabled={
                        !ptsValues?.period?.value ||
                        !ptsValues?.term?.value ||
                        !ptsValues?.session?.value ||
                        ptsValues?.session?.value?.length < 9 ||
                        allLoading
                    }
                    className="w-full md:w-auto min-w-[200px]"
                    onClick={handleCreate}
                >
                    Create Setting
                </Button>
            </div>
        </div>
    )
}

export default Create
