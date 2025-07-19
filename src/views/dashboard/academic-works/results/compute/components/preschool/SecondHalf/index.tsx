import { OptionType, PreschoolEvaluation } from '@/@types/common'
import { Card, Checkbox, Input, Select, Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect } from 'react'
import { preSchoolComputeOptions } from '../../../util/constant'
import {
    cognitiveDevelopmentAtom2,
    evaluationReportAtom2,
    extraActivitiesPreAtom2,
    headOfNurseryCommentPreAtom2,
    // PreschoolEvaluation,
    schoolOpenedPreAtom,
    selectedStudentAtom,
    subjectsLoadingPreAtom2,
    teacherCommentPreAtom2,
    timesAbsentPreAtom,
    timesPresentPreAtom,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import SecondHalfFooter from './SecondHalfFooter'
import SecondHalfHeader from './SecondHalfHeader'

const SecondHalf = () => {
    // const scoreType = useAtomValue(scoreTypeAtom)
    // const setResultStatus = useSetAtom(resultStatusPreAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(
        subjectsLoadingPreAtom2,
    )
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentPreAtom2)
    const [headOfNurseryComment, setHeadOfNurseryComment] = useAtom(
        headOfNurseryCommentPreAtom2,
    )
    const [evaluationReport, setEvaluationReport] = useAtom(
        evaluationReportAtom2,
    )
    const [cognitiveDevelopment, setCognitiveDevelopment] = useAtom(
        cognitiveDevelopmentAtom2,
    )
    const [extraActivities, setExtraActivities] = useAtom(
        extraActivitiesPreAtom2,
    )
    const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedPreAtom)
    const [timesPresent, setTimesPresent] = useAtom(timesPresentPreAtom)
    const timesAbsent = useAtomValue(timesAbsentPreAtom)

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

    const preSchoolCog =
        preSchoolSubjects?.filter(
            ({ category }) => category === 'Cognitive Development',
        ) ?? []
    const preSchoolEva =
        preSchoolSubjects?.filter(
            ({ category }) => category === 'Evaluation Report',
        ) ?? []

    const allFetchings =
        isFetchingPreSchoolSubjects ||
        isFetchingPreExtraCurricular ||
        isFetchingPrincipalComments ||
        isFetchingCompiledResults ||
        releaseResult.isPending ||
        withholdResult.isPending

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
            setSchoolOpened(compiledResults?.school_opened)
            setTimesPresent(compiledResults?.times_present)
        }
    }, [compiledResults, selectedStudent, allFetchings])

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
        preSchoolEva,
        preSchoolCog,
    })

    return (
        <Card
            header={{
                content: <SecondHalfHeader subjectsLoading={subjectsLoading} />,
                bordered: false,
            }}
            footer={{
                content: <SecondHalfFooter />,
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]">
                {
                    <div className="w-full flex flex-col min-h-[50vh] md:min-h-[70vh]">
                        {/* Attendance */}
                        <div className="mb-[0px]">
                            <div className="mb-[10px] flex items-center">
                                <h6 className="">Attendance:</h6>
                            </div>
                            <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading && (
                                    <>
                                        <div className="flex flex-col space-y-3 col-span-2">
                                            <p className="whitespace-nowrap">
                                                Number of times school opened
                                            </p>
                                            <Input
                                                type="text"
                                                placeholder="Enter Score"
                                                className={classNames(
                                                    'w-full',
                                                    // {
                                                    //     'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                    //         schoolOpened === '',
                                                    // },
                                                )}
                                                value={schoolOpened ?? 0}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        )
                                                    )
                                                        return
                                                    // setAdditionalCreds({
                                                    //     ...schoolOpened,
                                                    //     school_opened: value,
                                                    // })
                                                    setSchoolOpened(value)
                                                    // if (Number(value) === 0) {
                                                    //     setTimesPresent('0')
                                                    // }
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-3 col-span-2">
                                            <p className="whitespace-nowrap">
                                                Number of times present
                                            </p>
                                            <Input
                                                type="text"
                                                placeholder="Enter Score"
                                                className={classNames(
                                                    'w-full',
                                                    // {
                                                    //     'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                    //         timesPresent === '',
                                                    // },
                                                )}
                                                value={timesPresent ?? '0'}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        ) ||
                                                        Number(value) >
                                                            Number(schoolOpened)
                                                    )
                                                        return
                                                    // setAdditionalCreds({
                                                    //     ...additionalCreds,
                                                    //     times_present: value,
                                                    // })
                                                    setTimesPresent(value)
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-3 col-span-2">
                                            <p className="whitespace-nowrap">
                                                Number of times absent
                                            </p>
                                            <Input
                                                readOnly
                                                type="text"
                                                placeholder="Enter Score"
                                                value={timesAbsent}
                                            />
                                        </div>
                                    </>
                                )}
                                {subjectsLoading &&
                                    Array.from(new Array(3))?.map((_, i) => {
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
                        </div>
                        {/* Evaluation report */}
                        <div className="mt-[20px]">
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
                                    <div className=" grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-4  lg:grid-cols-4 lg:gap-5 items-start">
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
                                    <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-4  lg:grid-cols-4 lg:gap-5 items-start">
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

export default SecondHalf
