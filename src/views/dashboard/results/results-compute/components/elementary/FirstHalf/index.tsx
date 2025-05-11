import { Card, Input, Skeleton } from '@/components/ui'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import { useCompute } from '../../../util/useCompute'
import {
    computedSubjectsAtom,
    ptsValuesAtom,
    resultStatusAtom,
    scoreSettingsAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import FirstHalfFooter from './FirstHalfFooter'
import FirstHalfHeader from './FirstHalfHeader'
// import {
//     resultTypeAtom,
//     scoreTypeAtom,
// } from '@/views/dashboard/Home/util/store'

const FirstHalf = () => {
    // const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    // const ptsValues = useAtomValue(ptsValuesAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    // const [tagValues, setTagValues] = useAtom(tagValuesAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
        },
        getFirstAssessmentResult: {
            data: firstAssessmentResults,
            isFetching: isFetchingFirstAssessmentResults,
        },
        getSecondAssessmentResult: {
            data: secondAssessmentResults,
            isFetching: isFetchingSecondAssessmentResults,
        },

        releaseResult,
        withholdResult,
    } = useCompute()

  

    const resultData = tagValues?.assessment?.value === "First Assessment" ? firstAssessmentResults : tagValues?.assessment?.value === "Second Assessment" ? secondAssessmentResults : midtermResults

    const maxScore =
        scoreSettings?.segments && scoreSettings?.segments?.length <= 2
            ? 40
            : 20

    const allFetchings =
        isFetchingSubjects ||
        isFetchingMidtermResults ||
        isFetchingFirstAssessmentResults ||
        isFetchingSecondAssessmentResults ||
        releaseResult.isPending ||
        withholdResult.isPending

    // const maxScore = resultType?.has_two_assessment === 1 ? 20 : 40

    useEffect(() => {
        const adjustResults = () => {
            if (
                resultData?.results2 !== undefined &&
                resultData?.results2?.length > 0 &&
                resultData?.results2?.length != subjects?.length
            ) {
                return subjects?.map((sb, i) => {
                    const rs = resultData?.results2?.find(
                        (rs) => rs.subject === sb.subject,
                    )
                    if (rs) {
                        return {
                            id: i + 1,
                            subject: rs.subject,
                            score: rs.score,
                            grade: rs.grade,
                        }
                    } else {
                        return {
                            id: i + 1,
                            subject: sb.subject,
                            score: sb.score,
                            grade: sb.grade,
                        }
                    }
                })
            } else {
                return resultData?.results2
            }
        }

        const finalSubjects =
            resultData?.results2 !== undefined &&
            resultData.results2.length > 0
                ? adjustResults
                : subjects

        if (allFetchings) {
            setSubjectsLoading(true)
        } else {
            setSubjectsLoading(true)
            setTimeout(() => {
                setSubjectsLoading(false)
            }, 500)
        }
        setComputedSubjects(finalSubjects)
        setTeacherComment(resultData?.teacher_comment)
        setResultStatus(resultData?.status)
    }, [selectedStudent, resultData?.results2, allFetchings])

    console.log({
        maxScore,
        firstAssessmentResults,
        midtermResults,
        tagValues,
        resultData
    })

    return (
        <Card
            header={{
                content: <FirstHalfHeader subjectsLoading={subjectsLoading} />,
                bordered: false,
            }}
            footer={{
                content: <FirstHalfFooter />,
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]">
                {
                    <div className="w-full flex flex-col min-h-[50vh] md:min-h-[70vh]">
                        {/* Evaluation report */}
                        <div className="">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Evaluation Report:</h5>
                                <>
                                    {maxScore && (
                                        <h5 className="text-yellow-500">
                                            {maxScore}(mks)
                                        </h5>
                                    )}
                                    {!maxScore && (
                                        <Skeleton width={50} height={20} />
                                    )}
                                </>
                            </div>
                            <div className="pb-5 border-b grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading &&
                                    Boolean(computedSubjects) &&
                                    computedSubjects?.map((sb, i) => {
                                        return (
                                            <div
                                                key={sb.id}
                                                className="flex flex-col space-y-3 col-span-2"
                                            >
                                                <p className="whitespace-nowrap">
                                                    {i + 1}. {sb.subject}
                                                </p>
                                                <Input
                                                    type="text"
                                                    placeholder="Enter Score"
                                                    className={classNames(
                                                        'w-full',
                                                        {
                                                            'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                                sb.score === '',
                                                        },
                                                    )}
                                                    value={sb.score}
                                                    onChange={({
                                                        target: { value },
                                                    }) => {
                                                        if (
                                                            Number.isNaN(
                                                                Number(value),
                                                            )
                                                        )
                                                            return
                                                        if (
                                                            Number(value) >
                                                            Number(maxScore)
                                                        )
                                                            return

                                                        const fd =
                                                            computedSubjects.map(
                                                                (s) => ({
                                                                    ...s,
                                                                    score:
                                                                        s.subject ===
                                                                        sb.subject
                                                                            ? value
                                                                            : s.score,
                                                                }),
                                                            )
                                                        setComputedSubjects(fd)
                                                    }}
                                                />
                                            </div>
                                        )
                                    })}
                                {subjectsLoading &&
                                    Array.from(new Array(8))?.map((_, i) => {
                                        return (
                                            <div
                                                key={i}
                                                className="flex flex-col space-y-3 col-span-2"
                                            >
                                                <Skeleton animation={true} />
                                                <Skeleton
                                                    height={50}
                                                    animation={true}
                                                />
                                            </div>
                                        )
                                    })}
                                {!subjectsLoading &&
                                    Boolean(computedSubjects) === false &&
                                    Array.from(new Array(8))?.map((_, i) => {
                                        return (
                                            <div
                                                key={i}
                                                className="flex flex-col space-y-3 col-span-2"
                                            >
                                                <Skeleton animation={false} />
                                                <Skeleton
                                                    height={50}
                                                    animation={false}
                                                />
                                            </div>
                                        )
                                    })}
                            </div>
                        </div>

                        {/* teacher's comment */}
                        <div className="pt-5">
                            <h5 className="mb-3">{`Teacher's Comment`} </h5>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter comment"
                                    className="w-full"
                                    value={
                                        // midtermResults?.teacher_comment
                                        teacherComment
                                    }
                                    onChange={({ target: { value } }) => {
                                        setTeacherComment(value)
                                    }}
                                />
                            )}
                            {subjectsLoading && (
                                <Skeleton height={80} animation={true} />
                            )}
                        </div>
                    </div>
                }
            </div>
        </Card>
    )
}

export default FirstHalf
