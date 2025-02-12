import { Card, Checkbox, Skeleton } from '@/components/ui'
import { useAtom } from 'jotai'
import { useEffect, useMemo, useState } from 'react'
import { settings2 } from '../../util/constant'
import { sheetingSettingsAtom, sheetingSettingsAtom2 } from '../../util/store'

const FirstHalf = () => {
    const [sheetSettings, setSheetsettings] = useAtom(sheetingSettingsAtom2)
    const [update, setUpdate] = useState(0)

    const academicSession = useMemo(
        () => sheetSettings?.find((s) => s.id === '1'),
        [sheetSettings, update],
    )

    const comments = useMemo(
        () => sheetSettings?.find((s) => s.id === '7'),
        [sheetSettings, update],
    )

    useEffect(() => {
        setSheetsettings(settings2)
    }, [])

    console.log({
        sheetSettings,
        settings2,
        academicSession,
    })
    return (
        <Card className="min-h-[70vh]">
            <div className="mb-5 grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                {settings2?.map((st) => {
                    return (
                        <div
                            key={st.id}
                            className="border rounded-[10px] py-3 px-5 col-span-2"
                        >
                            <Checkbox
                                checked={sheetSettings?.some(
                                    (x) =>
                                        x.name === st.name && x.value === '1',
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
                                                src="/img/others/sheet_academic_session_first.jpg"
                                                alt=""
                                                className="w-full"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                            {/* {true && ( */}
                            {sheetSettings && sheetSettings?.length === 0 && (
                                <div className="w-full">
                                    <Skeleton width={'100%'} height={500} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default FirstHalf
