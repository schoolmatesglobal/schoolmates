import { Card, Input, Skeleton } from '@/components/ui'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import { useCompute } from '../../../util/useCompute'
import {
    computedSubjectsAtom,
    resultStatusAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    teacherCommentAtom,
} from '../../../util/store'
import FirstHalfFooter from './FirstHalfFooter'
import FirstHalfHeader from './FirstHalfHeader'
// import {
//     resultTypeAtom,
//     scoreTypeAtom,
// } from '@/views/dashboard/Home/util/store'

const FirstHalf = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
        },
        releaseResult,
        withholdResult,
    } = useCompute()

    const allFetchings =
        isFetchingSubjects ||
        isFetchingMidtermResults ||
        releaseResult.isPending ||
        withholdResult.isPending

    // const maxScore = resultType?.has_two_assessment === 1 ? 20 : 40

    useEffect(() => {
        const adjustResults = () => {
            if (
                midtermResults?.results2 !== undefined &&
                midtermResults?.results2?.length > 0 &&
                midtermResults?.results2?.length != subjects?.length
            ) {
                return subjects?.map((sb, i) => {
                    const rs = midtermResults?.results2?.find(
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
                return midtermResults?.results2
            }
        }

        const finalSubjects =
            midtermResults?.results2 !== undefined &&
            midtermResults.results2.length > 0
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
        setTeacherComment(midtermResults?.teacher_comment)
        setResultStatus(midtermResults?.status)
    }, [selectedStudent, midtermResults?.results2, allFetchings])

    // console.log({
    //     midtermResults,
    //     subjectsLoading,
    //     computedSubjects,
    //     allFetchings,
    // })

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
                                    {scoreType?.maxScore && (
                                        <h5 className="text-yellow-500">
                                            {scoreType?.maxScore}(mks)
                                        </h5>
                                    )}
                                    {!scoreType?.maxScore && (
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
                                                            Number(40)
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
