import { Card, Checkbox, Skeleton } from '@/components/ui'
import { useAtom } from 'jotai'
import { useEffect, useMemo, useState } from 'react'
import { settings2 } from '../../util/constant'
import {
    loadingAtom,
    sheetingSettingsAtom,
    sheetingSettingsAtom2,
} from '../../util/store'

const FirstHalf = () => {
    const [sheetSettings, setSheetsettings] = useAtom(sheetingSettingsAtom)
    const [update, setUpdate] = useState(0)
    const [loading, setLoading] = useAtom(loadingAtom)

    const settingById = (id: number) => sheetSettings?.find((s) => s.id === id)

    const academicSession = useMemo(() => settingById(1), [sheetSettings])

    const comments = useMemo(() => settingById(2), [sheetSettings])

    // useEffect(() => {
    //     setSheetsettings(settings2)
    // }, [])

    const handleCheckboxChange = (
        value: boolean,
        setting: (typeof settings)[0],
    ) => {
        if (setting.compulsory) return

        setLoading(true)
        setTimeout(() => {
            setSheetsettings((prev) => {
                const filtered = (prev || []).filter(
                    (s) => s.name !== setting.name,
                )
                return [...filtered, { ...setting, value: value ? '1' : '0' }]
            })
            setLoading(false)
        }, 1000)
    }

    const renderImageSection = (condition: boolean, src: string) => {
        if (!condition) return null
        return (
            <div className="w-full">
                <img src={src} alt="" className="w-full" />
            </div>
        )
    }

    console.log({
        sheetSettings,
        settings2,
        academicSession,
    })
    return (
         <Card className="min-h-[70vh]">
                    <div className="mb-5 grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-5 items-start">
                        {settings2.map((st) => {
                            const isChecked = sheetSettings?.some(
                                (x) => x.name === st.name && x.value === '1',
                            )
        
                            return (
                                <div
                                    key={st.id}
                                    className="border rounded-[10px] py-3 px-5 col-span-2"
                                >
                                    <Checkbox
                                        checked={isChecked}
                                        checkboxClass="text-blue-500"
                                        className="w-full"
                                        disabled={st.compulsory || loading}
                                        onChange={(value) => {
                                            handleCheckboxChange(value, st)
                                        }}
                                    >
                                        {/* <Skeleton className='w-[100px] xl:w-[150px] 2xl:w-[200px]' height={20} /> */}
                                        {loading ? (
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
                                {loading ? (
                                    <Skeleton width={'100%'} height={500} />
                                ) : sheetSettings && sheetSettings?.length > 0 ? (
                                    <div>
                                        {renderImageSection(
                                            academicSession?.value === '1',
                                            '/img/others/sheet_academic_session_first.jpg',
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

export default FirstHalf
