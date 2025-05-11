import { Card } from '@/components/ui'
import { useThemeStore } from '@/store/themeStore'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import StudentRow from './components/StudentRow'
import ViewHeader from './components/ViewHeader'
import Elementary from './components/elementary'
import { resultTypeAtom, scoreSettingsAtom, tagValuesAtom } from './util/store'
import { useView } from './util/useView'

/** Example purpose only */
const ResultView = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    // const { layout, setSideNavCollapse } = useThemeStore((state) => state)

    // const sideNavCollapse = layout.sideNavCollapse

    // const setResultType = useSetAtom(resultTypeAtom)
    const setScoreSettings = useSetAtom(scoreSettingsAtom)

    const { isStudent } = useDesignation()

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
        },
        // getResultType: {
        //     data: resultTypeData,
        //     isFetching: isFetchingResultType,
        // },
        getScoreSettings: {
            data: scoreSettingsData,
            isFetching: isFetchingScoreSettings,
        },
    } = useView()

    // useEffect(() => {
    //     setResultType(resultTypeData)
    // }, [resultTypeData, isFetchingResultType])

    useEffect(() => {
        setScoreSettings(scoreSettingsData)
    }, [scoreSettingsData, isFetchingScoreSettings])

    // useEffect(() => {
    //     setSideNavCollapse(true)
    // }, [])

    // console.log({ tagValues })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <ViewHeader />
            </Card>

            {/* floating student row */}
            <>
                {tagValues?.period && !isStudent && (
                    <StudentRow
                        students={students}
                        isFetching={isFetchingStudents}
                    />
                )}
            </>

            {/* {false && ( */}
            {!tagValues?.period && (
                <Card>
                    <div className="min-h-[45vh] md:min-h-[60vh]">
                        {
                            <div className="w-full flex min-h-[45vh] md:min-h-[60vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/result_teacher2.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}

            {/* Elementary */}
            {tagValues?.period && students && students.length > 0 && (
                <Elementary />
            )}

            {tagValues?.period && students && students.length === 0 && (
                <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                    <div className="flex flex-col items-center space-y-3">
                        <img
                            src="/img/others/404.png"
                            className="h-[100px] md:h-[150px] w-fit object-contain"
                        />
                        <p className="text-[16px] md:text-[20px] font-bold">
                            No student(s) in class
                        </p>
                    </div>
                </div>
            )}
            {/* {<Elementary />} */}
        </div>
    )
}

export default ResultView
