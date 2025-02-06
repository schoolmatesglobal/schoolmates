import { Card } from '@/components/ui'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import ComputeHeader from './components/ComputeHeader'
import StudentRow from './components/StudentRow'
import Elementary from './components/elementary'
import { useView } from './util/hook'
import { resultTypeAtom, subjectsLoadingAtom, tagValuesAtom } from './util/store'
import { useThemeStore } from '@/store/themeStore'

/** Example purpose only */
const ResultView = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    const { layout, setSideNavCollapse } = useThemeStore((state) => state)
   

    const sideNavCollapse = layout.sideNavCollapse

    const setResultType = useSetAtom(resultTypeAtom)

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
        },
        getResultType: {
            data: resultTypeData,
            isFetching: isFetchingResultType,
        },
    } = useView()

    useEffect(() => {
        setResultType(resultTypeData)
    }, [resultTypeData, isFetchingResultType])

    // useEffect(() => {
    //     setSideNavCollapse(true)
    // }, [])

    console.log({ tagValues })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <ComputeHeader />
            </Card>

            {/* floating student row */}
            <>
                {tagValues?.period && (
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
            {tagValues?.period && <Elementary />}
            {/* {<Elementary />} */}
        </div>
    )
}

export default ResultView
