import { Card, Checkbox, Input, Select, Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { preSchoolComputeOptions } from '../../../util/constant'
import {
    cognitiveDevelopmentAtom,
    evaluationReportAtom,
    extraActivitiesPreAtom,
    headOfNurseryCommentPreAtom,
    // PreschoolEvaluation,
    selectedStudentAtom,
    subjectsLoadingPreAtom,
    teacherCommentPreAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import FirstHalfFooter from './FirstHalfFooter'
import FirstHalfHeader from './FirstHalfHeader'
import { OptionType, PreschoolEvaluation } from '@/@types/common'
import { useEffect } from 'react'
import classNames from '@/utils/classNames'

const FirstHalf = () => {
    // const scoreType = useAtomValue(scoreTypeAtom)
    // const setResultStatus = useSetAtom(resultStatusPreAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(
        subjectsLoadingPreAtom,
    )
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentPreAtom)
    const [headOfNurseryComment, setHeadOfNurseryComment] = useAtom(
        headOfNurseryCommentPreAtom,
    )
    const [evaluationReport, setEvaluationReport] =
        useAtom(evaluationReportAtom)
    const [cognitiveDevelopment, setCognitiveDevelopment] = useAtom(
        cognitiveDevelopmentAtom,
    )
    const [extraActivities, setExtraActivities] = useAtom(
        extraActivitiesPreAtom,
    )
    const selectedStudent = useAtomValue(selectedStudentAtom)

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
        getPreExtraCurricular: {
            data: preExtraCurricular,
            isFetching: isFetchingPreExtraCurricular,
        },
        getPrincipalComments: {
            data: principalComments,
            isFetching: isFetchingPrincipalComments,
        },
        getPreschoolCompiledResults: {
            data: compiledResults,
            isFetching: isFetchingCompiledResults,
        },
        releaseResult,
        withholdResult,
    } = useCompute()

    const preSchoolCog = preSchoolSubjects?.filter(
        ({ category }) => category === 'Cognitive Development',
    )
    const preSchoolEva = preSchoolSubjects?.filter(
        ({ category }) => category === 'Evaluation Report',
    )

    const allFetchings =
        isFetchingPreSchoolSubjects ||
        isFetchingPreExtraCurricular ||
        isFetchingPrincipalComments ||
        isFetchingCompiledResults ||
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

    useEffect(() => {
        if (allFetchings) {
            setSubjectsLoading(true)
        } else {
            setSubjectsLoading(true)
            setTimeout(() => {
                setSubjectsLoading(false)
            }, 500)
        }
        if (compiledResults) {
            setEvaluationReport(compiledResults?.evaluation_report || [])
            setCognitiveDevelopment(
                compiledResults?.cognitive_development || [],
            )
            setExtraActivities(
                compiledResults?.extra_curricular_activities || [],
            )
            setTeacherComment(compiledResults?.teacher_comment)
            setHeadOfNurseryComment(compiledResults?.hos_comment)
        }
    }, [compiledResults, selectedStudent, allFetchings])

    // useEffect(() => {

    // }, [allFetchings])

    console.log({
        // midtermResults,
        // subjectsLoading,
        // computedSubjects,
        // allFetchings,
        preSchoolSubjects,
        evaluationReport,
        cognitiveDevelopment,
        // subjectsLoading,
        extraActivities,
        principalComments,
        compiledResults,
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
                        <div className="mb-[0px]">
                            <div className="mb-[10px] flex items-center">
                                <h6 className="">
                                    Evaluation Report:{' '}
                                    <span className="italic text-gray-500">
                                        {!subjectsLoading &&
                                            preSchoolEva?.length === 0 &&
                                            '(No Subject Assigned)'}
                                    </span>
                                </h6>
                            </div>
                            {!subjectsLoading &&
                                Array.isArray(preSchoolEva) &&
                                preSchoolEva?.length > 0 && (
                                    <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-4 lg:grid-cols-4 lg:gap-5 items-start">
                                        {preSchoolEva?.map((sb, i) => {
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
                                                                    <p className="whitespace-nowrap line-clamp-1">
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
                                    </div>
                                )}
                            {subjectsLoading && (
                                <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {Array.from(new Array(4))?.map((_, i) => {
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
                                </div>
                            )}
                            {/* {!subjectsLoading && preSchoolEva?.length === 0 && (
                                <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {Array.from(new Array(2))?.map((_, i) => {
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
                            )} */}
                        </div>
                        {/* Cognitive Development */}
                        <div
                            className={classNames(
                                'pt-[15px] border-t mt-[20px]',
                            )}
                        >
                            <div className="mb-[10px] flex items-center space-x-[10px]">
                                <h6 className="">
                                    Cognitive Development:{' '}
                                    <span className="italic text-gray-500">
                                        {!subjectsLoading &&
                                            preSchoolCog?.length === 0 &&
                                            '(No Subject Assigned)'}
                                    </span>
                                </h6>
                            </div>
                            {!subjectsLoading &&
                                Array.isArray(preSchoolCog) &&
                                preSchoolCog?.length > 0 && (
                                    <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-4 lg:grid-cols-4 lg:gap-5 items-start">
                                        {preSchoolCog?.map((sb, i) => {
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
                                                                    <p className="whitespace-nowrap line-clamp-1">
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
                                    </div>
                                )}
                            {subjectsLoading && (
                                <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {Array.from(new Array(4))?.map((_, i) => {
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
                                </div>
                            )}
                            {/* {!subjectsLoading && preSchoolCog?.length === 0 && (
                                <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {Array.from(new Array(2))?.map((_, i) => {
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
                            )} */}
                        </div>
                        {/* Extra curricular activities */}
                        <div className="pt-[15px] border-t mt-[20px]">
                            <div className="mb-[10px] flex items-center space-x-[10px]">
                                <h6 className="">
                                    Extra Curricular Activities:
                                </h6>
                            </div>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading &&
                                    Array.isArray(preExtraCurricular) &&
                                    preExtraCurricular?.length > 0 &&
                                    preExtraCurricular?.map((ac) => {
                                        return (
                                            <div
                                                key={ac.id}
                                                className="border rounded-[10px] py-3 px-5 col-span-2"
                                            >
                                                <Checkbox
                                                    checked={extraActivities?.some(
                                                        (x) =>
                                                            x.name ===
                                                                ac.name &&
                                                            x.value === '1',
                                                    )}
                                                    checkboxClass="text-blue-500"
                                                    className="w-full"
                                                    onChange={(value) => {
                                                        setExtraActivities(
                                                            () => {
                                                                const updatedActivities =
                                                                    (
                                                                        extraActivities ||
                                                                        []
                                                                    ).filter(
                                                                        (
                                                                            activity,
                                                                        ) =>
                                                                            activity.name !==
                                                                            ac.name,
                                                                    )

                                                                updatedActivities.push(
                                                                    {
                                                                        name: ac?.name,
                                                                        value: value
                                                                            ? '1'
                                                                            : '0',
                                                                    },
                                                                )

                                                                return updatedActivities
                                                            },
                                                        )
                                                    }}
                                                >
                                                    {toSentenceCase(ac?.name)}
                                                </Checkbox>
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
                                                {/* <Skeleton animation={true} /> */}
                                                <Skeleton
                                                    height={50}
                                                    animation={true}
                                                />
                                            </div>
                                        )
                                    })}
                                {!subjectsLoading &&
                                    Boolean(preSchoolSubjects) === false &&
                                    Array.from(new Array(8))?.map((_, i) => {
                                        return (
                                            <div
                                                key={i}
                                                className="flex flex-col col-span-2"
                                            >
                                                {/* <Skeleton animation={false} /> */}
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
                        <div className="pt-[15px] border-t mt-[25px]">
                            <h6 className="mb-[10px]">
                                {`Teacher's Comment`}{' '}
                            </h6>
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

                        {/* Head of nursery's comment */}
                        <div className="pt-[15px] border-t mt-[20px]">
                            <h6 className="mb-[10px]">
                                {`Head of Nursery's Comment`}{' '}
                            </h6>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter comment"
                                    className="w-full"
                                    value={
                                        // midtermResults?.teacher_comment
                                        headOfNurseryComment
                                    }
                                    onChange={({ target: { value } }) => {
                                        setHeadOfNurseryComment(value)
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
