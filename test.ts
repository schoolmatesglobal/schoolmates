import { Card, Checkbox, Input, Select, Skeleton } from '@/components/ui'
// import { scoreTypeAtom } from '@/views/dashboard/Home/util/store'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import { abacusOptions } from '../../../util/constant'
import { useCompute } from '../../../util/hook'
import {
    abacusAtom,
    computedSubjectsAtom2,
    extraActivitiesAtom,
    hosCommentAtom,
    resultStatusAtom2,
    schoolOpenedAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom2,
    teacherCommentAtom2,
    timesAbsentAtom,
    timesPresentAtom,
} from '../../../util/store'
import SecondHalfFooter from './SecondHalfFooter'
import SecondHalfHeader from './SecondHalfHeader'

const SecondHalf = () => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const scoreType = useAtomValue(scoreTypeAtom)

    const setResultStatus = useSetAtom(resultStatusAtom2)
    const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
    const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
    const [abacus, setAbacus] = useAtom(abacusAtom)
    const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
    const timesAbsent = useAtomValue(timesAbsentAtom)

    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    const [hosComment, setHosComment] = useAtom(hosCommentAtom)
    const [computedSubjects, setComputedSubjects] = useAtom(
        computedSubjectsAtom2,
    )

    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getActivities: { data: activities,  },
        getEndOfTermResult: {
            data: getEndOfTermResults,
            isFetching: isFetchingEndOfTermResults,
        },
    } = useCompute()

    const allFetchings = isFetchingSubjects || isFetchingEndOfTermResults

    useEffect(() => {
        const adjustResults = () => {
            if (
                getEndOfTermResults?.results2 !== undefined &&
                getEndOfTermResults?.results2?.length > 0 &&
                getEndOfTermResults?.results2?.length != subjects?.length
            ) {
                return subjects?.map((sb, i) => {
                    const rs = getEndOfTermResults?.results2?.find(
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
                return getEndOfTermResults?.results2
            }
        }

        const finalSubjects =
            getEndOfTermResults?.results2 !== undefined &&
            getEndOfTermResults.results2.length > 0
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
        setTeacherComment(getEndOfTermResults?.teacher_comment)
        setResultStatus(getEndOfTermResults?.status)
        setSchoolOpened(getEndOfTermResults?.school_opened)
        setTimesPresent(getEndOfTermResults?.times_present)
        setAbacus({
            name: getEndOfTermResults?.abacus?.name
                ? {
                      value: getEndOfTermResults?.abacus?.name,
                      label: getEndOfTermResults?.abacus?.name,
                  }
                : null,
        })
        setExtraActivities(getEndOfTermResults?.extra_curricular_activities)
    }, [selectedStudent, getEndOfTermResults?.results2, allFetchings])

    console.log({
        // midtermResults,
        // subjectsLoading,
        // resultType,
        abacus,
        scoreType,
        computedSubjects,
        subjects,
        activities,
        getEndOfTermResults,
        extraActivities,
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
                        <div className="pb-5 border-b">
                            <h5 className="mb-5">Attendance: </h5>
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
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            schoolOpened === '',
                                                    },
                                                )}
                                                value={schoolOpened}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        )
                                                    )
                                                        return
                                                    // if (
                                                    //     Number(value) <
                                                    //     Number(timesPresent)
                                                    // )
                                                    //     return
                                                    setSchoolOpened(value)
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
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            timesPresent === '',
                                                    },
                                                )}
                                                value={timesPresent}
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
                                                        Number(schoolOpened)
                                                    )
                                                        return
                                                    setTimesPresent(value)
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-3 col-span-2">
                                            <p className="whitespace-nowrap">
                                                Number of times school opened
                                            </p>
                                            <Input
                                                readOnly
                                                type="text"
                                                placeholder="Enter Score"
                                                className={classNames(
                                                    'w-full',
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            timesAbsent === '',
                                                    },
                                                )}
                                                value={timesAbsent}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    console.log({ value })
                                                }}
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
                                {Boolean(computedSubjects) === false &&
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
                        {/* Evaluation report */}
                        <div className="pt-5 pb-5 border-b ">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Evaluation Report:</h5>
                                <>
                                    {scoreType?.exam && (
                                        <h5 className="text-yellow-500">
                                            {scoreType?.exam}(mks)
                                        </h5>
                                    )}
                                    {!scoreType?.exam && (
                                        <Skeleton width={50} height={20} />
                                    )}
                                </>
                            </div>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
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
                                                            Number(60)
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
                                {Boolean(computedSubjects) === false &&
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
                        {/* Abacus */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-5">Abacus: </h5>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                <div className="flex flex-col space-y-3 col-span-2">
                                    <p className="whitespace-nowrap">
                                        Abacus Computation
                                    </p>
                                    <Select
                                        isSearchable={false}
                                        placeholder="Please Select"
                                        options={abacusOptions}
                                        value={abacus?.name}
                                        onChange={(value) =>
                                            setAbacus({
                                                name: value,
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Extra curricular */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-5">
                                Extra Curricular Activities:{' '}
                            </h5>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {activities?.map((ac) => {
                                    return (
                                        <div
                                            key={ac.new_id}
                                            className="border rounded-[10px] py-3 px-5 col-span-2"
                                        >
                                            <Checkbox
                                                // defaultChecked
                                                checked={
                                                    extraActivities?.find(
                                                        (x) =>
                                                            x.name === ac.name,
                                                    )?.value === '1'
                                                }
                                                checkboxClass="text-blue-500"
                                                className="w-full"
                                                onChange={(e) => {
                                                    const itemIndex =
                                                        extraActivities?.findIndex(
                                                            (x) =>
                                                                x.name ===
                                                                ac.name,
                                                        )

                                                    // if (itemIndex !== -1 && extraActivities?.length) {
                                                    //     // Update existing item
                                                    //     const updatedExtraActivities =
                                                    //         [...extraActivities]
                                                    //     updatedExtraActivities[
                                                    //         itemIndex
                                                    //     ] = {
                                                    //         name: ac.name,
                                                    //         value: e.target
                                                    //             .checked
                                                    //             ? '1'
                                                    //             : '0',
                                                    //     }
                                                    //     setExtraActivities(
                                                    //         updatedExtraActivities,
                                                    //     )
                                                    // } else {
                                                    //     // Add new item
                                                    //     setExtraActivities([
                                                    //         ...extraActivities,
                                                    //         {
                                                    //             name: ac.name,
                                                    //             value: e.target
                                                    //                 .checked
                                                    //                 ? '1'
                                                    //                 : '0',
                                                    //         },
                                                    //     ])
                                                    // }
                                                }}
                                            >
                                                {ac?.name}
                                            </Checkbox>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* teacher's comment */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-3">{`Teacher's Comment`} </h5>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter teacher's comment"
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
                        {/* hos's comment */}
                        <div className="pt-5">
                            <h5 className="mb-3">{`HOS's Comment`} </h5>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter HOS's comment"
                                    className="w-full"
                                    value={hosComment}
                                    onChange={({ target: { value } }) => {
                                        setHosComment(value)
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
import { Card, Checkbox, Input, Select, Skeleton } from '@/components/ui'
// import { scoreTypeAtom } from '@/views/dashboard/Home/util/store'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect } from 'react'
import { abacusOptions } from '../../../util/constant'
import { useCompute } from '../../../util/hook'
import {
    abacusAtom,
    computedSubjectsAtom2,
    extraActivitiesAtom,
    hosCommentAtom,
    resultStatusAtom2,
    schoolOpenedAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom2,
    teacherCommentAtom2,
    timesAbsentAtom,
    timesPresentAtom,
} from '../../../util/store'
import SecondHalfFooter from './SecondHalfFooter'
import SecondHalfHeader from './SecondHalfHeader'

const SecondHalf = () => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const scoreType = useAtomValue(scoreTypeAtom)

    const setResultStatus = useSetAtom(resultStatusAtom2)
    const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
    const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
    const [abacus, setAbacus] = useAtom(abacusAtom)
    const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
    const timesAbsent = useAtomValue(timesAbsentAtom)

    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    const [hosComment, setHosComment] = useAtom(hosCommentAtom)
    const [computedSubjects, setComputedSubjects] = useAtom(
        computedSubjectsAtom2,
    )

    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getActivities: { data: activities,  },
        getEndOfTermResult: {
            data: getEndOfTermResults,
            isFetching: isFetchingEndOfTermResults,
        },
    } = useCompute()

    const allFetchings = isFetchingSubjects || isFetchingEndOfTermResults

    useEffect(() => {
        const adjustResults = () => {
            if (
                getEndOfTermResults?.results2 !== undefined &&
                getEndOfTermResults?.results2?.length > 0 &&
                getEndOfTermResults?.results2?.length != subjects?.length
            ) {
                return subjects?.map((sb, i) => {
                    const rs = getEndOfTermResults?.results2?.find(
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
                return getEndOfTermResults?.results2
            }
        }

        const finalSubjects =
            getEndOfTermResults?.results2 !== undefined &&
            getEndOfTermResults.results2.length > 0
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
        setTeacherComment(getEndOfTermResults?.teacher_comment)
        setResultStatus(getEndOfTermResults?.status)
        setSchoolOpened(getEndOfTermResults?.school_opened)
        setTimesPresent(getEndOfTermResults?.times_present)
        setAbacus({
            name: getEndOfTermResults?.abacus?.name
                ? {
                      value: getEndOfTermResults?.abacus?.name,
                      label: getEndOfTermResults?.abacus?.name,
                  }
                : null,
        })
        setExtraActivities(getEndOfTermResults?.extra_curricular_activities)
    }, [selectedStudent, getEndOfTermResults?.results2, allFetchings])

    console.log({
        // midtermResults,
        // subjectsLoading,
        // resultType,
        abacus,
        scoreType,
        computedSubjects,
        subjects,
        activities,
        getEndOfTermResults,
        extraActivities,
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
                        <div className="pb-5 border-b">
                            <h5 className="mb-5">Attendance: </h5>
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
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            schoolOpened === '',
                                                    },
                                                )}
                                                value={schoolOpened}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        )
                                                    )
                                                        return
                                                    // if (
                                                    //     Number(value) <
                                                    //     Number(timesPresent)
                                                    // )
                                                    //     return
                                                    setSchoolOpened(value)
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
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            timesPresent === '',
                                                    },
                                                )}
                                                value={timesPresent}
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
                                                        Number(schoolOpened)
                                                    )
                                                        return
                                                    setTimesPresent(value)
                                                }}
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-3 col-span-2">
                                            <p className="whitespace-nowrap">
                                                Number of times school opened
                                            </p>
                                            <Input
                                                readOnly
                                                type="text"
                                                placeholder="Enter Score"
                                                className={classNames(
                                                    'w-full',
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            timesAbsent === '',
                                                    },
                                                )}
                                                value={timesAbsent}
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    console.log({ value })
                                                }}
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
                                {Boolean(computedSubjects) === false &&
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
                        {/* Evaluation report */}
                        <div className="pt-5 pb-5 border-b ">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Evaluation Report:</h5>
                                <>
                                    {scoreType?.exam && (
                                        <h5 className="text-yellow-500">
                                            {scoreType?.exam}(mks)
                                        </h5>
                                    )}
                                    {!scoreType?.exam && (
                                        <Skeleton width={50} height={20} />
                                    )}
                                </>
                            </div>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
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
                                                            Number(60)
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
                                {Boolean(computedSubjects) === false &&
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
                        {/* Abacus */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-5">Abacus: </h5>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                <div className="flex flex-col space-y-3 col-span-2">
                                    <p className="whitespace-nowrap">
                                        Abacus Computation
                                    </p>
                                    <Select
                                        isSearchable={false}
                                        placeholder="Please Select"
                                        options={abacusOptions}
                                        value={abacus?.name}
                                        onChange={(value) =>
                                            setAbacus({
                                                name: value,
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Extra curricular */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-5">
                                Extra Curricular Activities:{' '}
                            </h5>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {activities?.map((ac) => {
                                    return (
                                        <div
                                            key={ac.new_id}
                                            className="border rounded-[10px] py-3 px-5 col-span-2"
                                        >
                                            <Checkbox
                                                // defaultChecked
                                                checked={
                                                    extraActivities?.find(
                                                        (x) =>
                                                            x.name === ac.name,
                                                    )?.value === '1'
                                                }
                                                checkboxClass="text-blue-500"
                                                className="w-full"
                                                onChange={(e) => {
                                                    const itemIndex =
                                                        extraActivities?.findIndex(
                                                            (x) =>
                                                                x.name ===
                                                                ac.name,
                                                        )

                                                    // if (itemIndex !== -1 && extraActivities?.length) {
                                                    //     // Update existing item
                                                    //     const updatedExtraActivities =
                                                    //         [...extraActivities]
                                                    //     updatedExtraActivities[
                                                    //         itemIndex
                                                    //     ] = {
                                                    //         name: ac.name,
                                                    //         value: e.target
                                                    //             .checked
                                                    //             ? '1'
                                                    //             : '0',
                                                    //     }
                                                    //     setExtraActivities(
                                                    //         updatedExtraActivities,
                                                    //     )
                                                    // } else {
                                                    //     // Add new item
                                                    //     setExtraActivities([
                                                    //         ...extraActivities,
                                                    //         {
                                                    //             name: ac.name,
                                                    //             value: e.target
                                                    //                 .checked
                                                    //                 ? '1'
                                                    //                 : '0',
                                                    //         },
                                                    //     ])
                                                    // }
                                                }}
                                            >
                                                {ac?.name}
                                            </Checkbox>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* teacher's comment */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-3">{`Teacher's Comment`} </h5>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter teacher's comment"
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
                        {/* hos's comment */}
                        <div className="pt-5">
                            <h5 className="mb-3">{`HOS's Comment`} </h5>
                            {!subjectsLoading && (
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter HOS's comment"
                                    className="w-full"
                                    value={hosComment}
                                    onChange={({ target: { value } }) => {
                                        setHosComment(value)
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
