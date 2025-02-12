import { Card, Checkbox, Skeleton } from '@/components/ui'
import React, { useEffect, useMemo, useState } from 'react'
import { settings } from './util/constant'
import { sheetingSettingsAtom } from './util/store'
import { useAtom } from 'jotai'
import SheetHeader from './components/SheetHeader'

const SheetSettingsPage = () => {
    const [sheetSettings, setSheetsettings] = useAtom(sheetingSettingsAtom)
    const [update, setUpdate] = useState(0)

    const academicSession = useMemo(
        () => sheetSettings?.find((s) => s.id === '1'),
        [sheetSettings, update],
    )
    const academicRating = useMemo(
        () => sheetSettings?.find((s) => s.id === '2'),
        [sheetSettings, update],
    )
    const gradePoint = useMemo(
        () => sheetSettings?.find((s) => s.id === '3'),
        [sheetSettings, update],
    )
    const monitoringData = useMemo(
        () => sheetSettings?.find((s) => s.id === '4'),
        [sheetSettings, update],
    )
    const extraCurricular = useMemo(
        () => sheetSettings?.find((s) => s.id === '5'),
        [sheetSettings, update],
    )
    const chartReport = useMemo(
        () => sheetSettings?.find((s) => s.id === '6'),
        [sheetSettings, update],
    )
    const comments = useMemo(
        () => sheetSettings?.find((s) => s.id === '7'),
        [sheetSettings, update],
    )

    useEffect(() => {
        setSheetsettings(settings)
    }, [])

    console.log({
        sheetSettings,
        settings,
        academicSession,
        academicRating,
        gradePoint,
    })
    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <SheetHeader />
            </Card>
            <Card className="min-h-[70vh]">
                <div className="mb-5 grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                    {settings?.map((st) => {
                        return (
                            <div
                                key={st.id}
                                className="border rounded-[10px] py-3 px-5 col-span-2"
                            >
                                <Checkbox
                                    checked={sheetSettings?.some(
                                        (x) =>
                                            x.name === st.name &&
                                            x.value === '1',
                                    )}
                                    checkboxClass="text-blue-500"
                                    className="w-full"
                                    disabled={st.compulsory}
                                    onChange={(value) => {
                                        if (st.compulsory) return
                                        setUpdate((prev) => prev + 1)
                                        setSheetsettings(() => {
                                            const updatedSettings = (
                                                sheetSettings || []
                                            )?.filter(
                                                (setting) =>
                                                    setting.name !== st.name,
                                            )

                                            updatedSettings.push({
                                                ...st,
                                                name: st.name,
                                                value: value ? '1' : '0',
                                            })

                                            return updatedSettings
                                        })
                                    }}
                                >
                                    <p className="line-clamp-1">{st.name}</p>
                                </Checkbox>
                            </div>
                        )
                    })}
                </div>

                <div
                    key={update}
                    className="min-h-[50vh] md:min-h-[70vh] pb-[30px]"
                >
                    <div className="relative w-full">
                        <div className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar -">
                            <div className="min-w-[1250px]  p-[10px]">
                                {/* {false && ( */}
                                {sheetSettings && sheetSettings?.length > 0 && (
                                    <div className="">
                                        {/* Academic Session */}
                                        {academicSession?.value === '1' && (
                                            <div className="w-full">
                                                <img
                                                    src="/img/others/sheet_academic_session.jpg"
                                                    alt=""
                                                    className="w-full"
                                                />
                                            </div>
                                        )}
                                        {/* Academic Rating Point */}
                                        {academicRating?.value === '1' &&
                                            gradePoint?.value === '1' && (
                                                <div className="w-full">
                                                    <img
                                                        src="/img/others/sheet_academic_rating1.jpg"
                                                        alt=""
                                                        className="w-full"
                                                    />
                                                </div>
                                            )}
                                        {academicRating?.value === '1' &&
                                            gradePoint?.value === '0' && (
                                                <div className="w-full">
                                                    <img
                                                        src="/img/others/sheet_academic_rating2.jpg"
                                                        alt=""
                                                        className="w-full"
                                                    />
                                                </div>
                                            )}
                                        {/* Monitoring data */}
                                        {monitoringData?.value === '1' && (
                                            <div className="w-full">
                                                <img
                                                    src="/img/others/sheet_monitoring_data.jpg"
                                                    alt=""
                                                    className="w-full"
                                                />
                                            </div>
                                        )}
                                        {/* Extra Curricular Activities */}
                                        {extraCurricular?.value === '1' && (
                                            <div className="w-full">
                                                <img
                                                    src="/img/others/sheet_extra_curricular.jpg"
                                                    alt=""
                                                    className="w-full"
                                                />
                                            </div>
                                        )}
                                        {/* Chart Report */}
                                        {chartReport?.value === '1' && (
                                            <div className="w-full">
                                                <img
                                                    src="/img/others/sheet_chart_report.jpg"
                                                    alt=""
                                                    className="w-full"
                                                />
                                            </div>
                                        )}
                                        {/* Comments*/}
                                        {comments?.value === '1' && (
                                            <div className="w-full">
                                                <img
                                                    src="/img/others/sheet_comments.jpg"
                                                    alt=""
                                                    className="w-full"
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}
                                {/* {true && ( */}
                                {sheetSettings &&
                                    sheetSettings?.length === 0 && (
                                        <div className="w-full">
                                            <Skeleton
                                                width={'100%'}
                                                height={500}
                                            />
                                        </div>
                                    )}
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default SheetSettingsPage
