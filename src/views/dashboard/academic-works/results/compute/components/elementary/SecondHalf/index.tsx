import {
    Card,
    Checkbox,
    Dialog,
    Input,
    Select,
    Skeleton,
} from '@/components/ui'
// import { scoreTypeAtom } from '@/views/dashboard/Home/util/store'
import { toSentenceCase } from '@/utils/logics'
import classNames from 'classnames'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { HiOutlineClipboardList } from 'react-icons/hi'
import { abacusOptions, reportOptions } from '../../../util/constant'
import {
    abacusAtom,
    additionalCredsAtom2,
    computedSubjectsAtom2,
    extraActivitiesAtom,
    hosCommentAtom,
    resultStatusAtom2,
    selectedStudentAtom,
    subjectsLoadingAtom2,
    teacherCommentAtom2,
} from '../../../util/store'
import { useCompute } from '../../../util/useCompute'
import SecondHalfFooter from './SecondHalfFooter'
import SecondHalfHeader from './SecondHalfHeader'
import { GetPrincipalCommentD } from '@/services/api-types'

const SecondHalf = () => {
    const selectedStudent = useAtomValue(selectedStudentAtom)

    // const scoreType = useAtomValue(scoreTypeAtom)

    const setResultStatus = useSetAtom(resultStatusAtom2)
    // const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
    // const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
    const [abacus, setAbacus] = useAtom(abacusAtom)
    const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
    // const timesAbsent = useAtomValue(timesAbsentAtom)

    const [additionalCreds, setAdditionalCreds] = useAtom(additionalCredsAtom2)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    const [hosComment, setHosComment] = useAtom(hosCommentAtom)
    const [computedSubjects, setComputedSubjects] = useAtom(
        computedSubjectsAtom2,
    )

    // State for HOS Comments dialog
    const [isCommentsDialogOpen, setIsCommentsDialogOpen] = useState(false)

    const {
        getActivities: { data: activities, isFetching: isFetchingActivities },
        // getEndOfTermResult: {
        //     data: getEndOfTermResults,
        //     isFetching: isFetchingEndOfTermResults,
        // },
        getDynamicEndTermResult: {
            data: dynamicEndTermResults,
            isFetching: isFetchingDynamicEndTermResults,
        },
        releaseResult,
        withholdResult,
        getSubjectByClass: {
            data: subjectData,
            isFetching: isFetchingSubjects,
        },
        getReports: { data: reportsData, isFetching: isFetchingReports },
        getSheetSettings: {
            data: sheetSettingsData,
            isFetching: isFetchingSheetSettings,
        },
        getPrincipalComments: {
            data: principalComments,
            isFetching: isFetchingPrincipalComments,
        },
        user,
    } = useCompute()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const getEndOfTermResults = dynamicEndTermResults?.results as any
    const subjects =
        Array.isArray(dynamicEndTermResults?.subjects) &&
        dynamicEndTermResults?.subjects?.length > 0
            ? dynamicEndTermResults?.subjects
            : subjectData

    const examScore = 60

    const handleSocialChecks = (
        property: string,
        type: string,
        value: string,
    ) => {
        if (additionalCreds && additionalCreds[property]) {
            const find = additionalCreds[property].find((x) => x.name === type)
            if (find) {
                setAdditionalCreds({
                    ...additionalCreds,
                    [property]: additionalCreds[property].map((x) => {
                        if (x.name === type)
                            return {
                                name: type,
                                score: value,
                            }
                        return x
                    }),
                })
            } else {
                setAdditionalCreds({
                    ...additionalCreds,
                    [property]: [
                        ...additionalCreds[property],
                        {
                            name: type,
                            score: value,
                        },
                    ],
                })
            }
        } else {
            setAdditionalCreds({
                ...additionalCreds,
                [property]: [
                    {
                        name: type,
                        score: value,
                    },
                ],
            })
        }
    }

    const allFetchings =
        isFetchingSubjects ||
        isFetchingSheetSettings ||
        isFetchingDynamicEndTermResults ||
        isFetchingActivities ||
        isFetchingReports ||
        releaseResult.isPending ||
        withholdResult.isPending

    const hasMonitoringData =
        Array.isArray(sheetSettingsData) &&
        sheetSettingsData.some(
            (s) => s.name === 'Monitoring data' && s.value === '1',
        )

    const hasAbacus =
        Array.isArray(sheetSettingsData) &&
        sheetSettingsData.some((s) => s.name === 'Abacus' && s.value === '1')

    const hasExtraActivities =
        Array.isArray(sheetSettingsData) &&
        sheetSettingsData.some(
            (s) => s.name === 'Extra Curricular Activities' && s.value === '1',
        )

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
        setAdditionalCreds(getEndOfTermResults)
        setTeacherComment(getEndOfTermResults?.teacher_comment)
        setResultStatus(getEndOfTermResults?.status)
        // setSchoolOpened(getEndOfTermResults?.school_opened)
        // setTimesPresent(getEndOfTermResults?.times_present)
        setAbacus({
            name: getEndOfTermResults?.abacus?.name
                ? {
                      value: getEndOfTermResults?.abacus?.name,
                      label: getEndOfTermResults?.abacus?.name,
                  }
                : null,
        })
        setExtraActivities(getEndOfTermResults?.extra_curricular_activities)
        setHosComment(getEndOfTermResults?.hos_comment)
    }, [selectedStudent, getEndOfTermResults?.results2, allFetchings])

    console.log({
        // midtermResults,
        // subjectsLoading,
        // resultType,
        // abacus,
        // scoreType,
        computedSubjects,
        subjects,
        reportsData,
        activities,
        getEndOfTermResults,
        dynamicEndTermResults,
        principalComments,
        // extraActivities,
        // reportsData,
        // sheetSettingsData,
        // // psychomotorReports,
        // // pupilReports,
        // additionalCreds,
        // user,
    })

    return (
        <Card
            header={{
                content: <SecondHalfHeader subjectsLoading={subjectsLoading} />,
                bordered: false,
            }}
            footer={{
                content: (
                    <SecondHalfFooter
                        hasMonitoringData={hasMonitoringData}
                        hasAbacus={hasAbacus}
                        hasExtraActivities={hasExtraActivities}
                    />
                ),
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
                                                            additionalCreds?.school_opened ===
                                                            '',
                                                    },
                                                )}
                                                value={
                                                    additionalCreds?.school_opened ??
                                                    0
                                                }
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        )
                                                    )
                                                        return
                                                    setAdditionalCreds({
                                                        ...additionalCreds,
                                                        school_opened: value,
                                                    })
                                                    // if (!value) {
                                                    //     setAdditionalCreds({
                                                    //         ...additionalCreds,
                                                    //         times_present: '0',
                                                    //         times_absent: '0',
                                                    //     })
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
                                                    {
                                                        'ring-[2px] focus:ring-[2px] ring-red-500 focus:ring-red-500':
                                                            additionalCreds?.times_present ===
                                                            '',
                                                    },
                                                )}
                                                value={
                                                    additionalCreds?.times_present ??
                                                    '0'
                                                }
                                                onChange={({
                                                    target: { value },
                                                }) => {
                                                    if (
                                                        Number.isNaN(
                                                            Number(value),
                                                        ) ||
                                                        Number(value) >
                                                            Number(
                                                                additionalCreds?.school_opened,
                                                            )
                                                    )
                                                        return
                                                    setAdditionalCreds({
                                                        ...additionalCreds,
                                                        times_present: value,
                                                    })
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
                                                value={
                                                    (additionalCreds?.school_opened
                                                        ? Number(
                                                              additionalCreds?.school_opened,
                                                          )
                                                        : 0) -
                                                    (additionalCreds?.times_present
                                                        ? Number(
                                                              additionalCreds?.times_present,
                                                          )
                                                        : 0)
                                                }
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
                        <div className="pt-5 pb-5 border-b ">
                            <div className="mb-5 flex items-center space-x-[10px]">
                                <h5 className="">Evaluation Report:</h5>
                                <>
                                    {
                                        <h5 className="text-yellow-500">
                                            {examScore}(mks)
                                        </h5>
                                    }
                                    {/* {!scoreType?.exam && (
                                        <Skeleton width={50} height={20} />
                                    )} */}
                                </>
                            </div>
                            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                {!subjectsLoading &&
                                    computedSubjects &&
                                    computedSubjects?.length > 0 &&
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
                                                            ) >
                                                            Number(examScore)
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
                                {computedSubjects?.length === 0 &&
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

                        {/* Psychomotor Performance / Pupil Report */}
                        {hasMonitoringData && (
                            <div className="">
                                {!subjectsLoading &&
                                    reportsData?.skillsList &&
                                    reportsData?.skillsList?.length > 0 &&
                                    reportsData?.skillsList?.map(
                                        (report, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className={classNames(
                                                        'pt-5 pb-5 border-b',
                                                        {
                                                            '': i !== 0,
                                                        },
                                                    )}
                                                >
                                                    <h5 className="mb-5">
                                                        {report?.report_type?.toLowerCase() ===
                                                            "pupil's monitoring report" &&
                                                        user?.campus?.includes(
                                                            'College',
                                                        )
                                                            ? 'Affective Development'
                                                            : toSentenceCase(
                                                                  report.report_type,
                                                              )}
                                                    </h5>
                                                    <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                                        {report?.attribute?.map(
                                                            (rd, i) => {
                                                                const val =
                                                                    (additionalCreds &&
                                                                        additionalCreds[
                                                                            report.report_type
                                                                                .toLowerCase()
                                                                                .split(
                                                                                    ' ',
                                                                                )
                                                                                .join(
                                                                                    '_',
                                                                                )
                                                                        ]?.find(
                                                                            (
                                                                                x,
                                                                            ) =>
                                                                                x.name ===
                                                                                rd.name,
                                                                        )
                                                                            ?.score) ||
                                                                    ''

                                                                console.log(
                                                                    'val:',
                                                                    val,
                                                                    typeof val,
                                                                )
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="flex flex-col space-y-3 col-span-2"
                                                                    >
                                                                        <p className="whitespace-nowrap">
                                                                            {i +
                                                                                1}
                                                                            .{' '}
                                                                            {toSentenceCase(
                                                                                rd.name,
                                                                            )}
                                                                        </p>
                                                                        <Select
                                                                            isSearchable={
                                                                                false
                                                                            }
                                                                            placeholder={
                                                                                val
                                                                                    ? val
                                                                                    : 'Select Value'
                                                                            }
                                                                            options={
                                                                                reportOptions
                                                                            }
                                                                            value={
                                                                                val
                                                                            }
                                                                            onChange={(
                                                                                value,
                                                                            ) => {
                                                                                handleSocialChecks(
                                                                                    report.report_type
                                                                                        .toLowerCase()
                                                                                        .split(
                                                                                            ' ',
                                                                                        )
                                                                                        .join(
                                                                                            '_',
                                                                                        ),
                                                                                    rd.name,
                                                                                    value,
                                                                                )
                                                                            }}
                                                                        />
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                        },
                                    )}
                            </div>
                        )}

                        {/* Abacus */}
                        {hasAbacus && (
                            <div className="pt-5 pb-5 border-b">
                                <h5 className="mb-5">Abacus: </h5>
                                <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {!subjectsLoading && (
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
                                    )}
                                    {subjectsLoading &&
                                        Array.from(new Array(1))?.map(
                                            (_, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="flex flex-col space-y-3 col-span-2"
                                                    >
                                                        <Skeleton
                                                            animation={true}
                                                        />
                                                        <Skeleton
                                                            height={50}
                                                            animation={true}
                                                        />
                                                    </div>
                                                )
                                            },
                                        )}
                                </div>
                            </div>
                        )}

                        {/* Extra curricular */}
                        {hasExtraActivities && (
                            <div className="pt-5 pb-5 border-b">
                                <h5 className="mb-5">
                                    Extra Curricular Activities:{' '}
                                </h5>
                                <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
                                    {!subjectsLoading &&
                                        activities?.map((ac) => {
                                            return (
                                                <div
                                                    key={ac.new_id}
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
                                                        {toSentenceCase(
                                                            ac?.name,
                                                        )}
                                                    </Checkbox>
                                                </div>
                                            )
                                        })}
                                    {subjectsLoading &&
                                        Array.from(new Array(8))?.map(
                                            (_, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="flex flex-col space-y-3 col-span-2"
                                                    >
                                                        <Skeleton
                                                            height={50}
                                                            animation={true}
                                                        />
                                                    </div>
                                                )
                                            },
                                        )}
                                    {Boolean(activities) === false &&
                                        Array.from(new Array(8))?.map(
                                            (_, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="flex flex-col space-y-3 col-span-2"
                                                    >
                                                        <Skeleton
                                                            height={50}
                                                            animation={true}
                                                        />
                                                    </div>
                                                )
                                            },
                                        )}
                                </div>
                            </div>
                        )}

                        {/* teacher's comment */}
                        <div className="pt-5 pb-5 border-b">
                            <h5 className="mb-3">
                                {user?.campus?.includes('College')
                                    ? `Progression Remark`
                                    : `Teacher's Comment`}{' '}
                            </h5>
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
                            <div className="flex items-center gap-2 mb-3">
                                <h5>{`HOS's Comment`}</h5>
                                <button
                                    type="button"
                                    className="text-blue-600 hover:text-blue-800 transition-colors p-1 rounded hover:bg-blue-50"
                                    title="Select from existing comments"
                                    onClick={() =>
                                        setIsCommentsDialogOpen(true)
                                    }
                                >
                                    <HiOutlineClipboardList size={24} />
                                </button>
                            </div>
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

            {/* HOS Comments Dialog */}
            <Dialog
                isOpen={isCommentsDialogOpen}
                onClose={() => setIsCommentsDialogOpen(false)}
                onRequestClose={() => setIsCommentsDialogOpen(false)}
            >
                <div className="p-6">
                    <h4 className="text-lg font-semibold mb-4">HOS Comments</h4>

                    {isFetchingPrincipalComments ? (
                        <div className="space-y-2">
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    ) : (
                        <div className="max-h-96 overflow-y-auto space-y-2">
                            {principalComments &&
                            principalComments.length > 0 ? (
                                principalComments.map(
                                    (comment: GetPrincipalCommentD) => (
                                        <div
                                            key={comment?.id}
                                            className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                                            onClick={() => {
                                                setHosComment(
                                                    comment?.attributes
                                                        ?.hos_comment,
                                                )
                                                setIsCommentsDialogOpen(false)
                                            }}
                                        >
                                            <p className="text-sm text-gray-700">
                                                {
                                                    comment?.attributes
                                                        ?.hos_comment
                                                }
                                            </p>
                                            {comment.attributes
                                                ?.hos_fullname && (
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {
                                                        comment?.attributes
                                                            ?.hos_fullname
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    ),
                                )
                            ) : (
                                <p className="text-gray-500 text-center py-4">
                                    No comments available
                                </p>
                            )}
                        </div>
                    )}

                    <div className="flex justify-end mt-4">
                        <button
                            type="button"
                            onClick={() => setIsCommentsDialogOpen(false)}
                            className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </Dialog>
        </Card>
    )
}

export default SecondHalf
