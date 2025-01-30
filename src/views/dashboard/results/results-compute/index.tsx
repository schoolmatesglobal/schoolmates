import { Card } from '@/components/ui'
import { useAtomValue, useSetAtom } from 'jotai'
import ComputeHeader from './components/ComputeHeader'
import Elementary from './components/elementary'
import StudentRow from './components/StudentRow'
import { useCompute } from './util/hook'
import { resultTypeAtom, tagValuesAtom } from './util/store'
import { useEffect } from 'react'

/** Example purpose only */
const ResultCompute = () => {
    const tagValues = useAtomValue(tagValuesAtom)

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
    } = useCompute()

    useEffect(() => {
        setResultType(resultTypeData)
    }, [resultTypeData, isFetchingResultType])

    console.log({ resultTypeData })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card
                header={{
                    content: <ComputeHeader />,
                    bordered: false,
                }}
            >
                <>
                    {tagValues?.period && (
                        <div className="border-t pt-5">
                            <div className="">
                                <StudentRow
                                    students={students}
                                    isFetching={isFetchingStudents}
                                />
                            </div>
                        </div>
                    )}
                </>
            </Card>

            {/* {false && ( */}
            {!tagValues?.period && (
                <Card>
                    <div className="min-h-[50vh] md:min-h-[70vh]">
                        {
                            <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/result_teacher.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}
            {/* {tagValues?.period && subjects.length === 0 && (
                        <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                            <div className="flex flex-col items-center space-y-3">
                                <img
                                    src="/img/others/404.png"
                                    className="h-[150px] md:h-[250px] w-fit object-contain"
                                />
                                <p className="text-[25px] font-bold">No Data</p>
                            </div>
                        </div>
                    )} */}

            {/* Elementary */}
            {tagValues?.period && <Elementary />}
            {/* {<Elementary />} */}
        </div>
    )
}

export default ResultCompute
