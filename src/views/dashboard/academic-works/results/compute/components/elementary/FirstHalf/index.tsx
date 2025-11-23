import { Card, Input, Skeleton } from '@/components/ui'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import {
    computedSubjectsAtom,
    resultStatusAtom,
    scoreSettingsAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import FirstHalfFooter from './FirstHalfFooter'
import FirstHalfHeader from './FirstHalfHeader'
// import _ from 'lodash'

const FirstHalf = () => {
    const setResultStatus = useSetAtom(resultStatusAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    // const [fakeLoading, setFakeLoading] = useState(false)

    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const {
        getDynamicMidTermResult: { data: mdR, isFetching: isFetchingMdR },
        getDynamicFirstAssessResult: { data: fdR, isFetching: isFetchingFdR },
        getDynamicSecondAssessResult: { data: sdR, isFetching: isFetchingSdR },
        getDynamicThirdAssessResult: { data: tdR, isFetching: isFetchingTdR },
        getDynamicFourthAssessResult: {
            data: ftdR,
            isFetching: isFetchingFtdR,
        },
        getSubjectByClass: {
            data: subjectData,
            isFetching: isFetchingSubjects,
        },
        releaseResult,
        withholdResult,
    } = useCompute()

    const allSub =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.subjects
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.subjects
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.subjects
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? ftdR?.subjects
                  : mdR?.subjects

    const allSubjects =
        Array.isArray(allSub) && allSub?.length > 0 ? allSub : subjectData

    // const allSubjects = _?.sortBy(allSub, 'subject') ?? []
    const resultData =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.results
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.results
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.results
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? ftdR?.results
                  : mdR?.results

    const maxScore =
        scoreSettings?.is_default === 1
            ? 40
            : scoreSettings?.is_default === 0 &&
                tagValues?.assessment?.value === 'First Assessment'
              ? scoreSettings?.segments[0]
              : tagValues?.assessment?.value === 'Second Assessment'
                ? scoreSettings?.segments[1]
                : tagValues?.assessment?.value === 'Third Assessment'
                  ? scoreSettings?.segments[2]
                  : tagValues?.assessment?.value === 'Fourth Assessment'
                    ? scoreSettings?.segments[3]
                    : 40

    const allFetchings =
        isFetchingSubjects ||
        isFetchingMdR ||
        isFetchingFdR ||
        isFetchingSdR ||
        isFetchingTdR ||
        isFetchingFtdR ||
        releaseResult.isPending ||
        withholdResult.isPending

    // const is40 = scoreSettings?.is_default === 1
    // const is2020 =
    //     scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 3
    // const is201010 =
    //     scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 4
    // const is10101010 =
    //     scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 5

    useEffect(() => {
        const adjustResults = () => {
            if (
                resultData?.results2 !== undefined &&
                resultData?.results2?.length > 0 &&
                resultData?.results2?.length != allSubjects?.length
            ) {
                return allSubjects?.map((sb, i) => {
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
            resultData?.results2 !== undefined && resultData.results2.length > 0
                ? adjustResults
                : allSubjects
        // const fs = _?.sortBy(finalSubjects, 'subject') ?? []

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
        // firstAssessmentResults,
        // midtermResults,
        computedSubjects,
        allSubjects,
        // finalSubjects,
        tagValues,
        resultData,
        mdR,
        fdR,
        sdR,
        tdR,
        ftdR,
        allSub,
        subjectData,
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
                                                <p className="whitespace-nowrap line-clamp-1">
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
                                                        const sanitizedValue =
                                                            value.replace(
                                                                /\s/g,
                                                                '',
                                                            ) // Remove all whitespace

                                                        if (
                                                            Number.isNaN(
                                                                Number(
                                                                    sanitizedValue,
                                                                ),
                                                            )
                                                        )
                                                            return
                                                        if (
                                                            Number(
                                                                sanitizedValue,
                                                            ) > Number(maxScore)
                                                        )
                                                            return

                                                        const fd =
                                                            computedSubjects.map(
                                                                (s) => ({
                                                                    ...s,
                                                                    score:
                                                                        s.subject ===
                                                                        sb.subject
                                                                            ? sanitizedValue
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
