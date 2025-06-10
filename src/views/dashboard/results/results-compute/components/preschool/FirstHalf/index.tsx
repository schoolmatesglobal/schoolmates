import { Card, Input, Select, Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useAtom } from 'jotai'
import { preSchoolComputeOptions } from '../../../util/constant'
import {
    cognitiveDevelopmentAtom,
    evaluationReportAtom,
    PreschoolEvaluation,
    subjectsLoadingPreAtom,
    teacherCommentPreAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import FirstHalfFooter from './FirstHalfFooter'
import FirstHalfHeader from './FirstHalfHeader'
import { OptionType } from '@/@types/common'

const FirstHalf = () => {
    // const scoreType = useAtomValue(scoreTypeAtom)
    // const setResultStatus = useSetAtom(resultStatusPreAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(
        subjectsLoadingPreAtom,
    )
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentPreAtom)
    const [evaluationReport, setEvaluationReport] =
        useAtom(evaluationReportAtom)
    const [cognitiveDevelopment, setCognitiveDevelopment] = useAtom(
        cognitiveDevelopmentAtom,
    )
    // const [computedSubjects, setComputedSubjects] = useAtom(
    //     computedSubjectsPreAtom,
    // )
    // const selectedStudent = useAtomValue(selectedStudentAtom)

    const getTopicValue = (
        evArray: PreschoolEvaluation[],
        subject: string,
        topic: string,
    ) => {
        const subjectItem = evArray?.find((item) => item.subject === subject)
        const topicItem = subjectItem?.topic?.find((t) => t.topic === topic)
        return topicItem
            ? preSchoolComputeOptions.find(
                  (opt) => opt.value === topicItem.score,
              ) || null
            : null
    }

    const onSubjectChange = (
        evArray: PreschoolEvaluation[],
        setEvArray: React.Dispatch<React.SetStateAction<PreschoolEvaluation[]>>,
        subject: string,
        topic: string,
        selectedOption: OptionType | null,
    ) => {
        const score = selectedOption?.value || ''
        const subjectIndex = evArray?.findIndex(
            (item) => item.subject === subject,
        )

        if (subjectIndex !== -1) {
            // Subject exists, update or add topic
            const existingSubject = evArray[subjectIndex]
            const topicIndex = existingSubject.topic.findIndex(
                (t) => t.topic === topic,
            )

            let updatedTopics
            if (topicIndex !== -1) {
                // Update existing topic
                updatedTopics = existingSubject.topic.map((t, i) =>
                    i === topicIndex ? { topic, score } : t,
                )
            } else {
                // Add new topic
                updatedTopics = [...existingSubject.topic, { topic, score }]
            }

            const newSubject = {
                ...existingSubject,
                topic: updatedTopics,
            }

            const newEvArray = [
                ...evArray.slice(0, subjectIndex),
                newSubject,
                ...evArray.slice(subjectIndex + 1),
            ]

            setEvArray(newEvArray)
        } else {
            // Add new subject with topic
            const subjectObject = {
                subject,
                topic: [{ topic, score }],
            }
            setEvArray([...(evArray || []), subjectObject])
        }
    }

    const {
        getPreschoolSubjects: {
            data: preSchoolSubjects,
            isFetching: isFetchingPreSchoolSubjects,
        },
        releaseResult,
        withholdResult,
    } = useCompute()

    const allFetchings =
        isFetchingPreSchoolSubjects ||
        releaseResult.isPending ||
        withholdResult.isPending

    // const maxScore = resultType?.has_two_assessment === 1 ? 20 : 40

    // useEffect(() => {
    //     const adjustResults = () => {
    //         if (
    //             midtermResults?.results2 !== undefined &&
    //             midtermResults?.results2?.length > 0 &&
    //             midtermResults?.results2?.length != subjects?.length
    //         ) {
    //             return subjects?.map((sb, i) => {
    //                 const rs = midtermResults?.results2?.find(
    //                     (rs) => rs.subject === sb.subject,
    //                 )
    //                 if (rs) {
    //                     return {
    //                         id: i + 1,
    //                         subject: rs.subject,
    //                         score: rs.score,
    //                         grade: rs.grade,
    //                     }
    //                 } else {
    //                     return {
    //                         id: i + 1,
    //                         subject: sb.subject,
    //                         score: sb.score,
    //                         grade: sb.grade,
    //                     }
    //                 }
    //             })
    //         } else {
    //             return midtermResults?.results2
    //         }
    //     }

    //     const finalSubjects =
    //         midtermResults?.results2 !== undefined &&
    //         midtermResults.results2.length > 0
    //             ? adjustResults
    //             : subjects

    //     if (allFetchings) {
    //         setSubjectsLoading(true)
    //     } else {
    //         setSubjectsLoading(true)
    //         setTimeout(() => {
    //             setSubjectsLoading(false)
    //         }, 500)
    //     }
    //     setComputedSubjects(finalSubjects)
    //     setTeacherComment(midtermResults?.teacher_comment)
    //     setResultStatus(midtermResults?.status)
    // }, [selectedStudent, midtermResults?.results2, allFetchings])

    console.log({
        // midtermResults,
        // subjectsLoading,
        // computedSubjects,
        // allFetchings,
        preSchoolSubjects,
        evaluationReport,
        cognitiveDevelopment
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
                        <div className="mb-[10px]">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Evaluation Report:</h5>
                            </div>
                            <div className="pb-5 border-b grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading &&
                                    Array.isArray(preSchoolSubjects) &&
                                    preSchoolSubjects?.length > 0 &&
                                    preSchoolSubjects
                                        ?.filter(
                                            ({ category }) =>
                                                category ===
                                                'Evaluation Report',
                                        )
                                        ?.map((sb, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-full col-span-2"
                                                >
                                                    {sb?.topic?.map(
                                                        (topic, index) => {
                                                            return (
                                                                <div
                                                                    key={index}
                                                                    className="flex flex-col space-y-3 w-full"
                                                                >
                                                                    <p className="whitespace-nowrap">
                                                                        {i + 1}.{' '}
                                                                        {toSentenceCase(
                                                                            topic?.name,
                                                                        )}{' '}
                                                                        (
                                                                        {toSentenceCase(
                                                                            sb?.name,
                                                                        )}
                                                                        )
                                                                    </p>
                                                                    <Select
                                                                        isSearchable={
                                                                            false
                                                                        }
                                                                        placeholder="Please Select"
                                                                        className="w-full"
                                                                        options={
                                                                            preSchoolComputeOptions
                                                                        }
                                                                        value={getTopicValue(
                                                                            evaluationReport,
                                                                            sb?.name,
                                                                            topic?.name,
                                                                        )}
                                                                        onChange={(
                                                                            value,
                                                                        ) => {
                                                                            onSubjectChange(
                                                                                evaluationReport,
                                                                                setEvaluationReport,
                                                                                sb?.name,
                                                                                topic?.name,
                                                                                value,
                                                                            )
                                                                        }}
                                                                    />
                                                                </div>
                                                            )
                                                        },
                                                    )}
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
                                {/* {!subjectsLoading &&
                                    Boolean(preSchoolSubjects) === false &&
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
                                    })} */}
                            </div>
                        </div>
                        {/* Cognitive Development */}
                        <div className="">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Cognitive Development:</h5>
                            </div>
                            <div className="pb-5 border-b grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading &&
                                    Array.isArray(preSchoolSubjects) &&
                                    preSchoolSubjects?.length > 0 &&
                                    preSchoolSubjects
                                        ?.filter(
                                            ({ category }) =>
                                                category ===
                                                'Cognitive Development',
                                        )
                                        ?.map((sb, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-full col-span-2"
                                                >
                                                    {sb?.topic?.map(
                                                        (topic, index) => {
                                                            return (
                                                                <div
                                                                    key={index}
                                                                    className="flex flex-col space-y-3 w-full"
                                                                >
                                                                    <p className="whitespace-nowrap">
                                                                        {i + 1}.{' '}
                                                                        {toSentenceCase(
                                                                            topic?.name,
                                                                        )}{' '}
                                                                        (
                                                                        {toSentenceCase(
                                                                            sb?.name,
                                                                        )}
                                                                        )
                                                                    </p>
                                                                    <Select
                                                                        isSearchable={
                                                                            false
                                                                        }
                                                                        placeholder="Please Select"
                                                                        className="w-full"
                                                                        options={
                                                                            preSchoolComputeOptions
                                                                        }
                                                                        value={getTopicValue(
                                                                            cognitiveDevelopment,
                                                                            sb?.name,
                                                                            topic?.name,
                                                                        )}
                                                                        onChange={(
                                                                            value,
                                                                        ) => {
                                                                            onSubjectChange(
                                                                                cognitiveDevelopment,
                                                                                setCognitiveDevelopment,
                                                                                sb?.name,
                                                                                topic?.name,
                                                                                value,
                                                                            )
                                                                        }}
                                                                    />
                                                                </div>
                                                            )
                                                        },
                                                    )}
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
                                {/* {!subjectsLoading &&
                                    Boolean(preSchoolSubjects) === false &&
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
                                    })} */}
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
