import { ScoreSettings } from '@/@types/common'
import { Card } from '@/components/ui'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import StudentRow from './components/StudentRow'
import ViewHeader from './components/ViewHeader'
import Elementary from './components/elementary'
import { scoreSettingsAtom, tagValuesAtom } from './util/store'
import { useView } from './util/useView'
import PreSchool from './components/preschool'

/** Example purpose only */
const ResultView = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    // const { layout, setSideNavCollapse } = useThemeStore((state) => state)

    // const sideNavCollapse = layout.sideNavCollapse

    // const setResultType = useSetAtom(resultTypeAtom)
    const setScoreSettings = useSetAtom(scoreSettingsAtom)

    const { isStudent, isPreSchool } = useDesignation()

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
        },
        getScoreSettings: {
            data: scoreSettingsData,
            isFetching: isFetchingScoreSettings,
        },
    } = useView()

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const scoreSet = scoreSettingsData as any

    useEffect(() => {
        setScoreSettings(scoreSet as ScoreSettings)
    }, [scoreSet, isFetchingScoreSettings])

    // console.log({ scoreSet })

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
                        // students={alls}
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

            {/* Elementary / Preschool*/}
            {tagValues?.period && (
                <>{isPreSchool ? <PreSchool /> : <Elementary />}</>
            )}

            {tagValues?.period &&
                !isStudent &&
                Array.isArray(students) &&
                students.length === 0 && (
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

            {/* Elementary */}
            {/* {tagValues?.period &&
                Array.isArray(students) &&
                students.length > 0 && <Elementary />} */}
        </div>
    )
}

export default ResultView
