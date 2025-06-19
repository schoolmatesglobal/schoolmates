import { Button, Card, Checkbox, Skeleton } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useMemo } from 'react'
import { settings, SheetSetting } from '../../util/constant'
import {
    loadingAtom,
    sheetingSettingsAtom2,
    tagValuesAtom,
} from '../../util/store'
import useSheet from '../../util/useSheet'
import { toastUtil } from '@/utils/toastUtil'
import { useView } from '@/views/dashboard/academic-works/results/view/util/useView'
import { useCompute } from '@/views/dashboard/academic-works/results/compute/util/useCompute'
// import { useView } from '@/views/dashboard/results/results-view/util/useView'
// import { useCompute } from '@/views/dashboard/results/results-compute/util/useCompute'

const SecondHalf = () => {
    const [sheetSettings, setSheetsettings] = useAtom(sheetingSettingsAtom2)
    const [loading, setLoading] = useAtom(loadingAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const {
        // getSheetSections: { data: sheetSections },
        postSheetSettings: {
            mutate: postSheetSettings,
            isPending: postSheetSettingsPending,
        },
        getSheetSettings: {
            data: sheetSettingsData,
            refetch: refetchSheetSettings,
            isFetching: getSheetSettingsPending,
        },
        user,
    } = useSheet()

    const { getSheetSettings: gss2 } = useView()
    const { getSheetSettings: gss3 } = useCompute()

    const settingById = (id: number) => sheetSettings?.find((s) => s.id === id)

    const academicSession = useMemo(() => settingById(1), [sheetSettings])
    const academicRating = useMemo(() => settingById(2), [sheetSettings])
    const gradePoint = useMemo(() => settingById(3), [sheetSettings])
    const monitoringData = useMemo(() => settingById(4), [sheetSettings])
    const abacusData = useMemo(() => settingById(5), [sheetSettings])
    const extraCurricular = useMemo(() => settingById(6), [sheetSettings])
    const chartReport = useMemo(() => settingById(7), [sheetSettings])
    const comments = useMemo(() => settingById(8), [sheetSettings])

    const handleCheckboxChange = (
        value: boolean,
        setting: (typeof settings)[0],
    ) => {
        if (setting.compulsory) return

        setLoading(true)

        const filtered = sheetSettings?.filter(
            (s) => s.name !== setting.name,
        ) as SheetSetting[]

        setSheetsettings([
            ...filtered,
            { ...setting, value: value ? '1' : '0' },
        ])
        setLoading(false)
    }

    const handlePostSheetSettings = () => {
        const ps = sheetSettings
            ?.filter((s) => s.value === '1')
            ?.map((s) => s.id)

        console.log({ ps, sheetSettings })
        postSheetSettings(
            {
                campus: user?.campus,
                period: tagValues.period?.value,
                term: tagValues.term?.value,
                sheet_ids: ps,
            },
            {
                onSuccess: () => {
                    refetchSheetSettings()
                    gss2.refetch()
                    gss3.refetch()
                    toastUtil(
                        'Sheet Settings Updated',
                        'Sheet settings updated successfully',
                        'success',
                    )
                    setLoading(false)
                },
                onError: (err) => {
                    console.log({ err })
                    toastUtil(
                        'Not Updated',
                        'Sheet settings update failed',
                        'danger',
                    )
                    setLoading(false)
                },
            },
        )
    }

    const renderImageSection = (condition: boolean, src: string) => {
        if (!condition) return null
        return (
            <div className="w-full">
                <img src={src} alt="" className="w-full" />
            </div>
        )
    }

    const cardFooter = (
        <div className="flex justify-end">
            <Button
                size="md"
                variant="solid"
                loading={postSheetSettingsPending}
                onClick={handlePostSheetSettings}
            >
                Save Sheet Settings
            </Button>
        </div>
    )

    const allLoading =
        postSheetSettingsPending || loading || getSheetSettingsPending

    useEffect(() => {
        if (Array.isArray(sheetSettingsData) && sheetSettingsData?.length > 0) {
            setSheetsettings(sheetSettingsData)
        } else {
            setSheetsettings(settings)
        }
    }, [sheetSettingsData?.length])

    console.log({
        sheetSettings,
        // sheetSections,
        // tagValues,
        sheetSettingsData,
        // user,
        settings,
    })

    return (
        <Card
            className="min-h-[70vh]"
            footer={{
                content: cardFooter,
                className: 'py-5 px-5',
            }}
        >
            <div className="mb-5 grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-5 items-start">
                {settings.map((st) => {
                    const isChecked = sheetSettings?.some(
                        (x) => x.name === st.name && x.value === '1',
                    )

                    return (
                        <div
                            key={st.id}
                            className="border rounded-[10px]  col-span-2"
                        >
                            <Checkbox
                                checked={isChecked}
                                checkboxClass="text-blue-500"
                                className="w-full py-3 px-5"
                                disabled={st.compulsory || allLoading}
                                onChange={(value) => {
                                    handleCheckboxChange(value, st)
                                }}
                            >
                                {allLoading ? (
                                    <Skeleton
                                        className="w-[100px] xl:w-[150px] 2xl:w-[200px]"
                                        height={20}
                                    />
                                ) : (
                                    <p className="line-clamp-1">{st.name}</p>
                                )}
                            </Checkbox>
                        </div>
                    )
                })}
            </div>

            <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px]">
                <div className="relative w-full overflow-x-auto overflow-y-hidden scrollbar-track-slate-200 scrollbar-thumb-slate-600">
                    <div className="min-w-[1250px] p-[10px]">
                        {!allLoading ? (
                            <div>
                                {renderImageSection(
                                    academicSession?.value === '1',
                                    '/img/others/sheet_academic_session.jpg',
                                )}
                                {renderImageSection(
                                    academicRating?.value === '1' &&
                                        gradePoint?.value === '1',
                                    '/img/others/sheet_academic_rating1.jpg',
                                )}
                                {renderImageSection(
                                    academicRating?.value === '1' &&
                                        gradePoint?.value === '0',
                                    '/img/others/sheet_academic_rating2.jpg',
                                )}
                                {renderImageSection(
                                    monitoringData?.value === '1',
                                    '/img/others/sheet_monitoring_data.jpg',
                                )}
                                {renderImageSection(
                                    abacusData?.value === '1',
                                    '/img/others/sheet_abacus.jpg',
                                )}
                                {renderImageSection(
                                    extraCurricular?.value === '1',
                                    '/img/others/sheet_extra_curricular.jpg',
                                )}
                                {renderImageSection(
                                    chartReport?.value === '1',
                                    '/img/others/sheet_chart_report.jpg',
                                )}
                                {renderImageSection(
                                    comments?.value === '1',
                                    '/img/others/sheet_comments.jpg',
                                )}
                            </div>
                        ) : (
                            <Skeleton width={'100%'} height={500} />
                        )}
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default SecondHalf
