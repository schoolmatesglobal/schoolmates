import { Card } from '@/components/ui'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import ComputeHeader from './components/ComputeHeader'
import Elementary from './components/elementary'
import StudentRow from './components/StudentRow'
import { useCompute } from './util/useCompute'
import { resultTypeAtom, scoreSettingsAtom, tagValuesAtom } from './util/store'
import { useDesignation } from '@/utils/useDesignation'
import PreSchool from './components/preschool'

/** Example purpose only */
const ResultCompute = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    // const setResultType = useSetAtom(resultTypeAtom)
    const [scoreSettings, setScoreSettings] = useAtom(scoreSettingsAtom)

    const { isPreSchool } = useDesignation()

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
        getDynamicMidTermResult: { data: mdR, isFetching: isFetchingMdR },
        getDynamicFirstAssessResult: { data: fdR, isFetching: isFetchingFdR },
        getDynamicSecondAssessResult: { data: sdR, isFetching: isFetchingSdR },
        getDynamicThirdAssessResult: { data: tdR, isFetching: isFetchingTdR },
    } = useCompute()

    const allLoading =
        isFetchingMdR ||
        // isFetchingStudents ||
        isFetchingFdR ||
        isFetchingSdR ||
        isFetchingTdR

    const allStudents =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.students
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.students
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.students
                : mdR?.students

    const allStudents2 =
        scoreSettings?.is_default === 1 ? mdR?.students : fdR?.students
    const alls = allStudents ?? allStudents2

    useEffect(() => {
        setScoreSettings(scoreSettingsData)
    }, [scoreSettingsData, isFetchingScoreSettings])

    // useEffect(() => {
    //     setResultType(resultTypeData)
    // }, [resultTypeData, isFetchingResultType])

    // console.log({ isPreSchool })
    console.log({ allStudents, allStudents2 })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <ComputeHeader />
            </Card>

            {/* floating student row */}
            <>
                {tagValues?.period && (
                    <StudentRow
                        students={alls}
                        isFetching={isFetchingStudents}
                    />
                )}
            </>

            {/* No parameters warning */}
            {!tagValues?.period && (
                <Card>
                    <div className="min-h-[45vh] md:min-h-[60vh]">
                        {
                            <div className="w-full flex min-h-[45vh] md:min-h-[60vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/result_teacher.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}

            {/* No students warning */}
            {tagValues?.period && Array.isArray(alls) && alls.length === 0 && (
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
            {isPreSchool ? (
                <>{tagValues?.period && <PreSchool />}</>
            ) : (
                <>{tagValues?.period && <Elementary />}</>
            )}
            {/* {<Preschool />} */}
        </div>
    )
}

export default ResultCompute
