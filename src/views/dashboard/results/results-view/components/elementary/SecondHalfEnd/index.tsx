import React from 'react'
import { Card, Checkbox, Skeleton } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useMemo, useRef, useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import { useReactToPrint } from 'react-to-print'
import {
    activities,
    affectiveDevelopment,
    ensureEvenGrade,
    ensureMonitoring,
    ensureMultipleOfSix,
    getScoreRemark,
    gradingPoints,
    keyRating,
    mergedArrays,
    psychomotorDevelopment,
    ratings,
    results,
} from '../../../util/constant'
import { useView } from '../../../util/useView'
import {
    abacusAtom,
    assessment1Atom2,
    examAtom,
    extraActivitiesAtom,
    hosCommentAtom,
    resultStatusAtom,
    resultStatusAtom2,
    schoolOpenedAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom2,
    tagValuesAtom,
    teacherCommentAtom2,
    timesAbsentAtom,
    timesPresentAtom,
} from '../../../util/store'
import Block from '../../ResultBlock'
import Heading from '../../ResultHeading'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'
import SecondHalfEndHeader from './SecondHalfEndHeader'
import classNames from '@/utils/classNames'
import type { ApexOptions } from 'apexcharts'
import { useDesignation } from '@/utils/useDesignation'

const SecondHalfEnd = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    const setResultStatus2 = useSetAtom(resultStatusAtom2)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    const resultStatus = useAtomValue(resultStatusAtom)
    const resultStatus2 = useAtomValue(resultStatusAtom2)

    const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
    const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
    const [abacus, setAbacus] = useAtom(abacusAtom)
    const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
    const [hosComment, setHosComment] = useAtom(hosCommentAtom)
    const timesAbsent = useAtomValue(timesAbsentAtom)

    const [exam, setExam] = useAtom(examAtom)
    const [assessment1, setAssessment1] = useAtom(assessment1Atom2)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const { isStudent, user } = useDesignation()

    // const { user } = useSessionUser()

    const {
        getCummulativeScores: {
            data: cummulativeScoresData,
            isFetching: isFetchingCummulative,
        },
        getYearlyClassAverage: {
            data: yearlyClassAverageData,
            isFetching: isFetchingYearlyClassAverage,
        },
        // getStudentByClassName: {
        //     // data: students,
        //     // isFetching: isFetchingStudents,
        // },
        // getResultType: {
        //     // data: resultTypeData,
        //     // isFetching: isFetchingResultType,
        // },
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
        },
        getEndOfTermResult: {
            data: endOfTermResults,
            isFetching: isFetchingEndOfTermResults,
        },
        getScoreGrading: {
            data: scoreGradingData,
            isFetching: isFetchingScoreGrading,
        },
        releaseResult,
        withholdResult,
    } = useView()

    // const merged = mergedArrays('second', subjects, assessment1, exam) ?? []

    const merged = useMemo(() => {
        return mergedArrays('second', subjects, assessment1, exam) ?? []
    }, [subjects, assessment1, exam])

    const state = useMemo(() => {
        const series = [
            {
                name: `${' '} ${' '} First Term`, // Tooltip title
                data: cummulativeScoresData?.map((rs) => {
                    return rs['First Term']
                }),
            },
            {
                name: `${' '} Second Term`, // Tooltip title
                data: cummulativeScoresData?.map((rs) => {
                    return rs['Second Term']
                }),
            },
            {
                name: `${' '} Third Term`, // Tooltip title
                data: cummulativeScoresData?.map((rs) => {
                    return rs['Third Term']
                }),
            },
        ]

        return {
            series: series,
            options: {
                chart: {
                    height: 350,
                    type: 'bar',
                    zoom: {
                        enabled: false,
                    },
                    toolbar: {
                        show: false,
                    },
                },
                colors: ['#15803d'],
                plotOptions: {
                    bar: {
                        horizontal: false,
                        columnWidth: '45%',
                        borderRadius: 4,
                    },
                },
                stroke: {
                    show: true,
                    width: 2,
                    colors: ['transparent'],
                },
                dataLabels: {
                    enabled: true,
                    // textAnchor: 'center',
                    style: {
                        colors: ['#fff'],
                    },
                },
                legend: {
                    show: false,
                },
                xaxis: {
                    categories: merged?.map((rs) => {
                        return [rs.subject]
                    }),
                    labels: {
                        style: {
                            colors: ['#000'],
                            fontSize: '12px',
                        },
                    },
                },
            },
        }
    }, [merged])

    const contentRef = useRef<HTMLDivElement>(null) // Reference for the content to print

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `Schoolmates_result`,
    })

    const newSelectedStudent = isStudent ? user : selectedStudent
    const placeholder =
        newSelectedStudent?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const allFetchings =
        isFetchingSubjects ||
        isFetchingMidtermResults ||
        isFetchingEndOfTermResults ||
        isFetchingScoreGrading ||
        isFetchingCummulative ||
        isFetchingYearlyClassAverage ||
        releaseResult.isPending ||
        withholdResult.isPending

    const totalMarks = useMemo(() => {
        return merged?.reduce((acc, item) => acc + Number(item.total), 0) ?? 0
    }, [merged])

    const subjectsLength = exam?.length ?? 0

    // const newSelectedStudent = isStudent ? user : selectedStudent
    // const studentsLength = students?.length ?? 0

    // const merged = mergeArrays(exam, assessment1) ?? []

    // const newActivities = ensureMultipleOfSix(extraActivities)

    const newActivities = useMemo(() => {
        return ensureMultipleOfSix(extraActivities)
    }, [extraActivities])

    const newScoreGrades = useMemo(() => {
        return ensureEvenGrade(scoreGradingData)
    }, [scoreGradingData])

    const newPsychDev = useMemo(() => {
        return ensureMonitoring(endOfTermResults?.psychomotor_performance)
    }, [endOfTermResults?.psychomotor_performance])

    const newPsychSkill = useMemo(() => {
        return ensureMonitoring(endOfTermResults?.psychomotor_skills)
    }, [endOfTermResults?.psychomotor_skills])

    const newPupilReport = useMemo(() => {
        return ensureMonitoring(endOfTermResults?.pupil_report)
    }, [endOfTermResults?.pupil_report])

    // const maxScore = resultType?.has_two_assessment === 1 ? 20 : 40

    useEffect(() => {
        if (allFetchings) {
            setSubjectsLoading(true)
        } else {
            setSubjectsLoading(true)
            setTimeout(() => {
                setSubjectsLoading(false)
            }, 500)
        }
        setExam(endOfTermResults?.results2)
        setAssessment1(midtermResults?.results2)
        setTeacherComment(endOfTermResults?.teacher_comment)
        setResultStatus(midtermResults?.status)
        setResultStatus2(endOfTermResults?.status)
        setSchoolOpened(endOfTermResults?.school_opened)
        setTimesPresent(endOfTermResults?.times_present)
        setAbacus({
            name: endOfTermResults?.abacus?.name
                ? {
                      value: endOfTermResults?.abacus?.name,
                      label: endOfTermResults?.abacus?.name,
                  }
                : null,
        })
        setExtraActivities(endOfTermResults?.extra_curricular_activities)
        setHosComment(endOfTermResults?.hos_comment)
        // setSchoolLogoUrl(user?.school?.schlogo)
    }, [
        selectedStudent,
        endOfTermResults?.results2,
        midtermResults?.results2,
        allFetchings,
    ])

    const getTotalYearlyScores = () => {
        return cummulativeScoresData?.reduce((a, item) => {
          return a + Number(item["Total Score"]);
        }, 0);
      };

    const hideActivities = useMemo(() => {
        return newActivities?.every((na) => na.value === '0')
    }, [newActivities])
    const hideResult =
        isStudent &&
        (exam?.length === 0 ||
            resultStatus !== 'released' ||
            resultStatus2 !== 'released')

    console.log({
        // scoreType,
        exam,
        cummulativeScoresData,
        yearlyClassAverageData,
        // subjects,
        // endOfTermResults,
        // assessment1,
        // midtermResults,
        // merged,
        // bm: Boolean(merged),
        // extraActivities,
        // newActivities,
        // hideActivities,
        // scoreGradingData,
        // newScoreGrades,
        // newPsychDev,
        // newPsychSkill,
        // newPupilReport,
        // resultStatus2,
        // hideResult,
        // merged2,
    })

    return (
        <Card
            header={{
                content: (
                    <SecondHalfEndHeader
                        subjectsLoading={subjectsLoading}
                        handlePrint={handlePrint}
                    />
                ),
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px]">
                <div className="relative w-full ">
                    <div className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar -">
                        {hideResult ? (
                            <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                                <div className="flex flex-col items-center space-y-3">
                                    <img
                                        src="/img/others/404.png"
                                        className="h-[100px] md:h-[150px] w-fit object-contain"
                                    />
                                    <p className="text-[16px] md:text-[20px] font-bold">
                                        Result is not released
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div
                                ref={contentRef}
                                className="min-w-[1250px]  p-[10px] "
                            >
                                <div className="border border-black">
                                    {/* School details */}
                                    <SchoolHeader
                                        user={user}
                                        selectedStudent={newSelectedStudent}
                                        placeholder={placeholder}
                                    />
                                    {/* Academic Session */}
                                    <>
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading
                                                text={`${tagValues?.session?.label} ACADEMIC SESSION`}
                                            />
                                        </div>
                                        {/* Row 1 */}
                                        <div className="w-full grid grid-cols-12">
                                            <Block
                                                title="STUDENT'S NAME"
                                                value={`${newSelectedStudent?.surname}, ${newSelectedStudent?.firstname} ${newSelectedStudent?.middlename}`}
                                                className="col-span-3"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="ADMISSION NUMBER"
                                                value={
                                                    newSelectedStudent?.admission_number
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="GENDER"
                                                value={toSentenceCase(
                                                    newSelectedStudent?.gender,
                                                )}
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="SESSION"
                                                value={
                                                    tagValues?.session?.label
                                                }
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TERM"
                                                value={
                                                    tagValues?.term?.label?.split(
                                                        ' ',
                                                    )[0]
                                                }
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="HALF"
                                                value={
                                                    tagValues?.period?.label?.split(
                                                        ' ',
                                                    )[0]
                                                }
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="CLASS"
                                                value={
                                                    endOfTermResults?.class_name
                                                        ? endOfTermResults?.class_name
                                                        : '---'
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="NO. IN CLASS"
                                                value={'---'}
                                                // value={studentsLength}
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                        </div>
                                        {/* Row 2 */}
                                        <div className="w-full grid grid-cols-12">
                                            <Block
                                                title="TOTAL SUBJECT"
                                                value={subjectsLength}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TOTAL MARKS OBTAINABLE"
                                                value={100 * subjectsLength}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TOTAL MARKS OBTAINED"
                                                value={totalMarks}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="CLASS AVERAGE"
                                                value="---"
                                                // value="Passed"
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="STUDENT'S AVERAGE"
                                                value="---"
                                                // value="65.13"
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="GRADE"
                                                value="---"
                                                // value="Passed"
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="POSITION"
                                                value="---"
                                                // value="13th"
                                                className="col-span-1"
                                                titleWrap={false}
                                            />
                                        </div>
                                    </>
                                    {/* Attendance Record */}
                                    <>
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="ATTENDANCE RECORD" />
                                        </div>
                                        {/* Row 1 */}
                                        <div className="w-full grid grid-cols-12">
                                            <Block
                                                value={
                                                    schoolOpened
                                                        ? schoolOpened
                                                        : '---'
                                                }
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    NUMBER OF TIMES <br />{' '}
                                                    SCHOOL OPENED
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    timesPresent
                                                        ? timesPresent
                                                        : '---'
                                                }
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    NUMBER OF <br /> TIMES
                                                    PRESENT
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    isNaN(timesAbsent as number)
                                                        ? '---'
                                                        : timesAbsent
                                                }
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    NUMBER OF <br /> TIMES
                                                    ABSENT
                                                </p>
                                            </Block>
                                            <Block
                                                value="---"
                                                // value="January 10, 2022"
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    SECOND TERM <br /> BEGAN
                                                </p>
                                            </Block>
                                            <Block
                                                value="---"
                                                // value="April 7, 2022"
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    SECOND TERM <br /> ENDS
                                                </p>
                                            </Block>
                                            <Block
                                                value="---"
                                                className="col-span-2"
                                            >
                                                <p className="text-black text-[14px]/[16px] py-1">
                                                    THIRD TERM <br /> BEGINS
                                                </p>
                                            </Block>
                                        </div>
                                    </>
                                    {/* Evaluation report */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="EVALUATION REPORT" />
                                        </div>
                                        {/* subjects column titles */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* subjects */}
                                            <Title className="text-black bg-yellow-100/50 col-span-4">
                                                <p className="">SUBJECTS </p>
                                            </Title>
                                            {/* CA */}
                                            <div className="col-span-2 grid grid-cols-4">
                                                <Title className="text-black  col-span-1 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
                                                        {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                        <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                            40
                                                        </p>
                                                    </div>
                                                </Title>
                                                <Title className="text-black  col-span-1 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
                                                        {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                        <p className="text-white border-t-[2px] border-black">
                                                            40
                                                        </p>
                                                    </div>
                                                </Title>
                                                <Title className="text-black  col-span-1 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
                                                        {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                        <p className="text-white border-t-[2px] border-black">
                                                            40
                                                        </p>
                                                    </div>
                                                </Title>
                                                <Title className="text-black  col-span-1 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
                                                        {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                        <p className="text-white border-t-[2px] border-black">
                                                            40
                                                        </p>
                                                    </div>
                                                </Title>
                                            </div>
                                            {/* Exam */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        EXAM
                                                    </p>
                                                    {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                    <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                        60
                                                    </p>
                                                </div>
                                            </Title>
                                            {/* Total */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        TOTAL
                                                    </p>
                                                    {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                    <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                        100
                                                    </p>
                                                </div>
                                            </Title>
                                            {/* class average */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <p className="bg-yellow-100/50 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                    CLASS <br /> AVERAGE
                                                </p>
                                            </Title>
                                            {/* grade */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <p className="bg-yellow-100/50 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                    GRADE
                                                </p>
                                            </Title>
                                            {/* Subject position */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        SUBJECT
                                                    </p>
                                                    {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                    <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                        POSITION
                                                    </p>
                                                </div>
                                            </Title>
                                            {/* Remark */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <p className="bg-yellow-100/50 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                    REMARK
                                                </p>
                                            </Title>
                                        </div>
                                        {/* subjects row values*/}
                                        {!subjectsLoading &&
                                            merged?.map((rs) => {
                                                return (
                                                    <div
                                                        key={rs.id}
                                                        className="w-full grid grid-cols-12"
                                                    >
                                                        {/* subjects name */}
                                                        <Title
                                                            text={rs.subject}
                                                            titleWrap={false}
                                                            className="col-span-4 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                        />
                                                        {/* CA value*/}
                                                        <div className="col-span-2 grid grid-cols-4">
                                                            <Title
                                                                text={
                                                                    rs.assessment1
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20 text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            {/* <Title className="text-black  col-span-1 px-0 py-0">
                                                            <p className="bg-lime-200/20 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                                {rs.assessment1}
                                                            </p>
                                                        </Title> */}
                                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                                <p className=" text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                                    0
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                                <p className=" text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                                    0
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                                <p className=" text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                                    0
                                                                </p>
                                                            </Title>
                                                        </div>
                                                        {/* exam value */}
                                                        <Title
                                                            text={rs.exam}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                        {/* total value */}
                                                        <Title
                                                            text={rs.total}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                        {/* class average value */}
                                                        <Title
                                                            text={'---'}
                                                            // text={rs.classAverage}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                        {/* grade value */}
                                                        <Title
                                                            // text={'---'}
                                                            text={
                                                                scoreGradingData &&
                                                                scoreGradingData?.length >
                                                                    0
                                                                    ? getScoreRemark(
                                                                          scoreGradingData,
                                                                          rs?.total,
                                                                      )?.grade
                                                                    : '---'
                                                            }
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                        {/* subject position value */}
                                                        <Title
                                                            text={'---'}
                                                            // text={rs.subjectPosition}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                        {/* remark value */}
                                                        <Title
                                                            text={
                                                                scoreGradingData &&
                                                                scoreGradingData?.length >
                                                                    0
                                                                    ? getScoreRemark(
                                                                          scoreGradingData,
                                                                          rs?.total,
                                                                      )?.remark
                                                                    : '---'
                                                            }
                                                            // text={rs.Remark}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black bg-lime-200/20"
                                                        />
                                                    </div>
                                                )
                                            })}
                                        {subjectsLoading &&
                                            Array.from(new Array(10))?.map(
                                                (rs, i) => {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="w-full grid grid-cols-12"
                                                        >
                                                            {/* subjects name */}
                                                            <Skeleton className="col-span-4 border border-black h-[30px] rounded-none" />
                                                            {/* CA value*/}
                                                            <div className="col-span-2 grid grid-cols-4">
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            </div>
                                                            {/* exam value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            {/* total value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            {/* class average value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            {/* grade value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            {/* subject position value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                            {/* remark value */}
                                                            <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                        </div>
                                                    )
                                                },
                                            )}

                                        {!subjectsLoading &&
                                            merged?.length === 0 &&
                                            Array.from(new Array(10))?.map(
                                                (rs, i) => {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="w-full grid grid-cols-12"
                                                        >
                                                            {/* subjects name */}
                                                            <Skeleton
                                                                className="col-span-4 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* CA value*/}
                                                            <div className="col-span-2 grid grid-cols-4">
                                                                <Skeleton
                                                                    className="col-span-1 border border-black h-[30px] rounded-none"
                                                                    animation={
                                                                        false
                                                                    }
                                                                />
                                                                <Skeleton
                                                                    className="col-span-1 border border-black h-[30px] rounded-none"
                                                                    animation={
                                                                        false
                                                                    }
                                                                />
                                                                <Skeleton
                                                                    className="col-span-1 border border-black h-[30px] rounded-none"
                                                                    animation={
                                                                        false
                                                                    }
                                                                />
                                                                <Skeleton
                                                                    className="col-span-1 border border-black h-[30px] rounded-none"
                                                                    animation={
                                                                        false
                                                                    }
                                                                />
                                                            </div>
                                                            {/* exam value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* total value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* class average value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* grade value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* subject position value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* remark value */}
                                                            <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                        </div>
                                                    )
                                                },
                                            )}
                                    </>
                                    {/* Cummulative Scores */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="CUMMULATIVE SCORES" />
                                        </div>
                                        {/* subjects column titles */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* subjects */}
                                            <Title className="text-black bg-yellow-100/50 col-span-4 h-[170px]">
                                                <p className="rotate-[0deg]">
                                                    SUBJECTS{' '}
                                                </p>
                                            </Title>
                                            <div className="col-span-8">
                                                <div className="grid grid-cols-12">
                                                    {/* first term */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    FIRST TERM{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* second term */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    SECOND TERM{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* third term */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    THIRD TERM{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* total */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    TOTAL{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* average */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    AVERAGE{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100.00
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* remark */}
                                                    <Title className="text-black  col-span-3 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    REMARK{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    Excellent
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* rank */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    RANK{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className="">
                                                                    N
                                                                    <sup className="text-[12px]">
                                                                        TH
                                                                    </sup>
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* class average */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    CLASS
                                                                    AVERAGE{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100.00
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* highest */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    HIGHEST{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                    {/* lowest */}
                                                    <Title className="text-black  col-span-1 px-0 py-0 bg-yellow-100/50 ">
                                                        <div className="flex flex-col w-full ">
                                                            <div className="h-[130px] flex items-center justify-center">
                                                                <p className="rotate-[-90deg] whitespace-nowrap ">
                                                                    LOWEST{' '}
                                                                </p>
                                                            </div>
                                                            <div className="h-[38px] flex items-center justify-center border-t-[2px] border-black">
                                                                <p className=" ">
                                                                    100.00
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </Title>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Subjects row values */}
                                        {cummulativeScoresData?.map((cs) => {
                                            return (
                                                <div
                                                    key={cs.id}
                                                    className="w-full grid grid-cols-12"
                                                >
                                                    {/* subjects name */}
                                                    <Title
                                                        text={cs?.subject}
                                                        titleWrap={false}
                                                        className="col-span-4 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                    />
                                                    <div className="col-span-8">
                                                        <div className="grid grid-cols-12">
                                                            {/* first term */}
                                                            <Title
                                                                text={
                                                                    cs[
                                                                        'First Term'
                                                                    ]
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* second term */}
                                                            <Title
                                                                text={
                                                                    cs[
                                                                        'Second Term'
                                                                    ]
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* third term */}
                                                            <Title
                                                                text={
                                                                    cs[
                                                                        'Third Term'
                                                                    ]
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* total */}
                                                            <Title
                                                                text={
                                                                    cs[
                                                                        'Total Score'
                                                                    ]
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* average */}
                                                            <Title
                                                                text={Number(
                                                                    cs[
                                                                        'Average Score'
                                                                    ],
                                                                )?.toFixed(2)}
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* remark */}
                                                            <Title
                                                                text={
                                                                    cs['Remark']
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-3 text-black bg-lime-200/20"
                                                            />
                                                            {/* rank */}
                                                            <Title
                                                                text={
                                                                    cs['Rank']
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* class average */}
                                                            <Title
                                                                text={Number(
                                                                    cs[
                                                                        'Class Average'
                                                                    ],
                                                                )?.toFixed(2)}
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* highest */}
                                                            <Title
                                                                text={
                                                                    cs[
                                                                        'Highest'
                                                                    ]
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                            {/* lowest */}
                                                            <Title
                                                                text={
                                                                    cs['Lowest']
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 text-black bg-lime-200/20"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}

                                        {/* End of year values heading */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="text-black bg-yellow-100/50 col-span-3">
                                                <p className="py-3">
                                                    END OF YEAR TOTAL SCORE
                                                </p>
                                            </Title>
                                            <Title className="text-black bg-yellow-100/50 col-span-3">
                                                <p className="py-3">
                                                    END OF YEAR CLASS AVERAGE
                                                </p>
                                            </Title>
                                            <Title className="text-black bg-yellow-100/50 col-span-3">
                                                <p className="py-3">
                                                    {`END OF YEAR PUPIL'S AVERAGE`}
                                                </p>
                                            </Title>
                                            <Title className="text-black bg-yellow-100/50 col-span-3">
                                                <p className="py-3">
                                                    {`END OF YEAR PUPIL'S GRADE`}
                                                </p>
                                            </Title>
                                        </div>
                                        {/* End of year values */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* end of year total */}
                                            <Title
                                                text={
                                                    getTotalYearlyScores() ?? "N/A"
                                                }
                                                titleWrap={false}
                                                className="col-span-3 text-black bg-lime-200/20"
                                            />
                                            {/* end of class average */}
                                            <Title
                                                text={
                                                    yearlyClassAverageData?.[
                                                        'Class Average'
                                                    ]?.toFixed(2)
                                                }
                                                titleWrap={false}
                                                className="col-span-3 text-black bg-lime-200/20"
                                            />
                                            {/* end of year pupils average */}
                                            <Title
                                                text={
                                                    yearlyClassAverageData?.[
                                                        'Student Average'
                                                    ]?.toFixed(2)
                                                }
                                                titleWrap={false}
                                                className="col-span-3 text-black bg-lime-200/20"
                                            />
                                            {/* end of year pupils grade */}
                                            <Title
                                                text={
                                                    yearlyClassAverageData?.[
                                                        'Grade'
                                                    ]
                                                }
                                                titleWrap={false}
                                                className="col-span-3 text-black bg-lime-200/20"
                                            />
                                        </div>
                                    </>
                                    {/* Academic rating */}
                                    <div className="w-full grid grid-cols-12">
                                        <div className="col-span-6 flex flex-col">
                                            <Title
                                                text="Academic Rating"
                                                titleWrap={false}
                                                className="col-span-6 px-2 text-black bg-lime-200 uppercase"
                                            />
                                            <div className="grid grid-cols-4">
                                                {newScoreGrades?.map(
                                                    (rt, i) => {
                                                        return (
                                                            <Title
                                                                key={i}
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 px-2 text-black  uppercase"
                                                            >
                                                                <p
                                                                    className={classNames(
                                                                        'py-11',
                                                                        {
                                                                            'text-white':
                                                                                rt.remark ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                >
                                                                    {rt.grade}
                                                                    :-{' '}
                                                                    {
                                                                        rt.score_from
                                                                    }{' '}
                                                                    -{' '}
                                                                    {
                                                                        rt.score_to
                                                                    }
                                                                    <br /> (
                                                                    {rt.remark})
                                                                </p>
                                                            </Title>
                                                        )
                                                    },
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-span-6 flex flex-col">
                                            <Title
                                                text="Grade Point (GP) - Rating"
                                                titleWrap={false}
                                                className="col-span-6 px-2 text-black bg-lime-200 uppercase"
                                            />
                                            <div className="border border-black h-full">
                                                {/* titles */}
                                                <div className="grid grid-cols-4 ">
                                                    <Title
                                                        text="Mark Range"
                                                        titleWrap={false}
                                                        className="col-span-1 px-2 text-black  uppercase border-0"
                                                    />
                                                    <Title
                                                        text="Remark"
                                                        titleWrap={false}
                                                        className="col-span-1 px-2 text-black  uppercase border-0"
                                                    />
                                                    <Title
                                                        text="Grade Point"
                                                        titleWrap={false}
                                                        className="col-span-1 px-2 text-black  uppercase border-0"
                                                    />
                                                    <Title
                                                        text="Key"
                                                        titleWrap={false}
                                                        className="col-span-1 px-2 text-black  uppercase border-0"
                                                    />
                                                </div>
                                                {/* values */}
                                                {newScoreGrades?.map(
                                                    (gp, i) => {
                                                        return (
                                                            <div
                                                                key={i}
                                                                className="grid grid-cols-4 "
                                                            >
                                                                <Title
                                                                    text={`${gp.score_from} - ${gp.score_to}`}
                                                                    titleWrap={
                                                                        false
                                                                    }
                                                                    className={classNames(
                                                                        'col-span-1 px-2 text-black  font-normal border-0',
                                                                        {
                                                                            'text-white':
                                                                                gp.remark ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                />
                                                                <Title
                                                                    text={
                                                                        gp.remark
                                                                    }
                                                                    titleWrap={
                                                                        false
                                                                    }
                                                                    className={classNames(
                                                                        'col-span-1 px-2 text-black  font-normal border-0',
                                                                        {
                                                                            'text-white':
                                                                                gp.remark ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                />
                                                                <Title
                                                                    text={'---'}
                                                                    titleWrap={
                                                                        false
                                                                    }
                                                                    className={classNames(
                                                                        'col-span-1 px-2 text-black  font-normal border-0',
                                                                        {
                                                                            'text-white':
                                                                                gp.remark ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                />
                                                                <Title
                                                                    text={'---'}
                                                                    titleWrap={
                                                                        false
                                                                    }
                                                                    className={classNames(
                                                                        'col-span-1 px-2 text-black  font-normal border-0',
                                                                        {
                                                                            'text-white':
                                                                                gp.remark ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                />
                                                            </div>
                                                        )
                                                    },
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {/* Pupil's monitoring */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="PUPIL'S MONITORING DATA" />
                                        </div>
                                        <div className="w-full grid grid-cols-12">
                                            {/* psychomotor Performance */}
                                            <div className="col-span-4 ">
                                                <div className="flex flex-col">
                                                    {/* Heading */}
                                                    <div className="grid grid-cols-12">
                                                        <Title className="text-black bg-yellow-100/50 col-span-10">
                                                            <p className="h-[50px] flex justify-center items-center">
                                                                PSYCHOMOTOR
                                                                PERFORMANCE{' '}
                                                            </p>
                                                        </Title>
                                                        <Title className="text-black bg-yellow-100/50 col-span-2">
                                                            <p className="h-[50px] flex justify-center items-center">
                                                                SCORE
                                                            </p>
                                                        </Title>
                                                    </div>
                                                    {/* Details */}
                                                    {/* {endOfTermResults?.psychomotor_performance?.map( */}
                                                    {newPsychDev?.map(
                                                        (pd, i) => {
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="grid grid-cols-12"
                                                                >
                                                                    <Title
                                                                        className={classNames(
                                                                            'text-black  col-span-10',
                                                                            {
                                                                                'text-white':
                                                                                    pd.name ===
                                                                                    'extra',
                                                                            },
                                                                        )}
                                                                    >
                                                                        <p className="py-2 flex w-full px-5 ">
                                                                            {
                                                                                pd.name
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                    <Title
                                                                        className={classNames(
                                                                            'text-black  col-span-2',
                                                                            {
                                                                                'text-white':
                                                                                    pd.name ===
                                                                                    'extra',
                                                                            },
                                                                        )}
                                                                    >
                                                                        <p className="py-2">
                                                                            {
                                                                                pd.score
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                </div>
                                                            )
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                            {/* cKey To rating */}
                                            <div className="col-span-4 ">
                                                <div className="flex flex-col">
                                                    {/* Heading */}
                                                    <div className="grid grid-cols-12 bg-yellow-100/50 ">
                                                        <Title className="text-black  col-span-12 ">
                                                            <p className=" text-[14px]/[15px] h-[50px] flex justify-center items-center">
                                                                KEY TO RATING ON{' '}
                                                                <br />{' '}
                                                                OBSERVABLE
                                                                BEHAVIOUR
                                                            </p>
                                                        </Title>
                                                    </div>
                                                    {/* Details */}
                                                    {keyRating?.map((kr) => {
                                                        return (
                                                            <div
                                                                key={kr.id}
                                                                className="grid grid-cols-12"
                                                            >
                                                                <Title
                                                                    className={classNames(
                                                                        'text-black font-normal col-span-10',
                                                                        {
                                                                            'text-white':
                                                                                kr.name ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                >
                                                                    <p className="py-2 flex w-full px-5">
                                                                        {/* {kr.grade} -{' '} */}
                                                                        {
                                                                            kr.name
                                                                        }
                                                                    </p>
                                                                </Title>
                                                                <Title
                                                                    className={classNames(
                                                                        'text-black font-normal col-span-2',
                                                                        {
                                                                            'text-white':
                                                                                kr.name ===
                                                                                'extra',
                                                                        },
                                                                    )}
                                                                >
                                                                    <p className="py-2">
                                                                        {
                                                                            kr.value
                                                                        }
                                                                    </p>
                                                                </Title>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                            {/* Pupil's Monitoring Data */}
                                            <div className="col-span-4 ">
                                                <div className="flex flex-col">
                                                    {/* Heading */}
                                                    <div className="grid grid-cols-12">
                                                        <Title className="text-black bg-yellow-100/50 col-span-10">
                                                            <p className="h-[50px] flex justify-center items-center">
                                                                {`PUPIL'S MONITORING DATA`}
                                                            </p>
                                                        </Title>
                                                        <Title className="text-black bg-yellow-100/50 col-span-2">
                                                            <p className="h-[50px] flex justify-center items-center">
                                                                SCORE
                                                            </p>
                                                        </Title>
                                                    </div>
                                                    {/* Details */}
                                                    {/* {endOfTermResults?.pupil_report?.map( */}
                                                    {newPupilReport?.map(
                                                        (ad, i) => {
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="grid grid-cols-12"
                                                                >
                                                                    <Title
                                                                        className={classNames(
                                                                            'text-black  col-span-10',
                                                                            {
                                                                                'text-white':
                                                                                    ad.name ===
                                                                                    'extra',
                                                                            },
                                                                        )}
                                                                    >
                                                                        <p className="py-2 flex w-full px-5">
                                                                            {
                                                                                ad.name
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                    <Title
                                                                        className={classNames(
                                                                            'text-black  col-span-2',
                                                                            {
                                                                                'text-white':
                                                                                    ad.name ===
                                                                                    'extra',
                                                                            },
                                                                        )}
                                                                    >
                                                                        <p className="py-2">
                                                                            {
                                                                                ad.score
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                </div>
                                                            )
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </>

                                    {/* Abacus */}
                                    <>
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="ABACUS" />
                                        </div>
                                        <div className="w-full grid grid-cols-12">
                                            {[
                                                'EXCELLENT',
                                                'GOOD',
                                                'FAIR',
                                                'NEED IMPROVEMENT',
                                            ]?.map((ab, i) => {
                                                const chk =
                                                    endOfTermResults?.abacus?.name?.toUpperCase()
                                                return (
                                                    <Title
                                                        key={i}
                                                        className="text-black col-span-3 px-0 "
                                                    >
                                                        <div className="flex flex-col w-full ">
                                                            <p className="py-2 bg-yellow-100/50">
                                                                {ab}
                                                            </p>
                                                            {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                            <div className=" border-t-[2px] border-black py-2">
                                                                <Checkbox
                                                                    readOnly={
                                                                        true
                                                                    }
                                                                    checked={
                                                                        chk ===
                                                                        ab
                                                                    }
                                                                    checkboxClass="text-green-500"
                                                                    // className={classNames(
                                                                    //     'cursor-default',
                                                                    //     {
                                                                    //         'opacity-0':
                                                                    //             at.name?.toLowerCase() ===
                                                                    //             'extra',
                                                                    //     },
                                                                    // )}
                                                                />
                                                            </div>
                                                        </div>
                                                    </Title>
                                                )
                                            })}
                                        </div>
                                    </>
                                    {/* Extra Curricular Activities */}
                                    {!hideActivities && (
                                        <>
                                            {/* Heading */}
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading text="EXTRA CURRICULAR ACTIVITIES" />
                                            </div>
                                            {/* Details */}
                                            <div className="w-full grid grid-cols-12">
                                                <div className="col-span-12 grid grid-cols-6">
                                                    {newActivities?.map(
                                                        (at, i) => {
                                                            return (
                                                                <Title
                                                                    key={i}
                                                                    titleWrap={
                                                                        true
                                                                    }
                                                                    className="col-span-1 px-2 text-black  uppercase"
                                                                >
                                                                    <div className="flex flex-col items-center justify-center space-y-2 py-6">
                                                                        <p
                                                                            className={classNames(
                                                                                {
                                                                                    'text-white':
                                                                                        at.name?.toLowerCase() ===
                                                                                        'extra',
                                                                                },
                                                                            )}
                                                                        >
                                                                            {
                                                                                at.name
                                                                            }
                                                                        </p>
                                                                        <Checkbox
                                                                            readOnly={
                                                                                true
                                                                            }
                                                                            checked={Boolean(
                                                                                Number(
                                                                                    at.value,
                                                                                ),
                                                                            )}
                                                                            checkboxClass="text-green-500"
                                                                            className={classNames(
                                                                                'cursor-default',
                                                                                {
                                                                                    'opacity-0':
                                                                                        at.name?.toLowerCase() ===
                                                                                        'extra',
                                                                                },
                                                                            )}
                                                                        />
                                                                    </div>
                                                                </Title>
                                                            )
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                    {/* Chart Report */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="CUMMULATIVE CHART REPORT" />
                                        </div>
                                        <div className="w-full flex items-center justify-center  border border-black py-0">
                                            <ReactApexChart
                                                options={
                                                    state.options as ApexOptions
                                                }
                                                series={
                                                    state.series as ApexAxisChartSeries
                                                }
                                                type="bar"
                                                height={450}
                                                width={1250}
                                                className="w-full h-full"
                                            />
                                        </div>
                                    </>
                                    {/* Class Teacher Comment */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="CLASS TEACHERS' GENERAL COMMENT" />
                                        </div>
                                        {/* Comment */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="col-span-12 text-black w-full px-5">
                                                <div className="pt-8 pb-3 w-full">
                                                    <p className="flex text-[17px] mb-3 font-normal italic  w-full">
                                                        {teacherComment
                                                            ? teacherComment
                                                            : 'No comment'}
                                                    </p>
                                                    <div className=" w-full flex justify-between">
                                                        {endOfTermResults?.teachers?.map(
                                                            (ts, i) => {
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="flex flex-col items-start"
                                                                    >
                                                                        {ts.signature ? (
                                                                            <img
                                                                                src={
                                                                                    ts.signature
                                                                                }
                                                                                // src="/img/others/sig2.jpg"
                                                                                alt=""
                                                                                className="h-[70px] w-fit mix-blend-multiply "
                                                                            />
                                                                        ) : (
                                                                            <div className="w-[100px] h-[70px]" />
                                                                        )}
                                                                        <p className="border-t-[2px] mt-[5px] border-black text-[17px]">
                                                                            {
                                                                                ts.name
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            </Title>
                                        </div>
                                    </>
                                    {/* HOS Comment */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="HOS / PRINCIPAL'S COMMENT" />
                                        </div>
                                        {/* Comment */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="col-span-12 text-black w-full px-5">
                                                <div className="pt-8 pb-3 w-full">
                                                    <p className="flex text-[17px] mb-3 font-normal italic  w-full">
                                                        {hosComment
                                                            ? hosComment
                                                            : 'No comment'}
                                                    </p>
                                                    <div className=" w-full flex justify-between">
                                                        {endOfTermResults?.hos?.map(
                                                            (ts, i) => {
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="flex flex-col items-start"
                                                                    >
                                                                        {ts.signature ? (
                                                                            <img
                                                                                src={
                                                                                    ts.signature
                                                                                }
                                                                                // src="/img/others/sig2.jpg"
                                                                                alt=""
                                                                                className="h-[70px] w-fit mix-blend-multiply "
                                                                            />
                                                                        ) : (
                                                                            <div className="w-[100px] h-[70px]" />
                                                                        )}
                                                                        <p className="border-t-[2px] mt-[5px] border-black text-[17px]">
                                                                            {
                                                                                ts.name
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            </Title>
                                        </div>
                                    </>
                                    {/* Director of studies */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="DIRECTOR OF STUDIES" />
                                        </div>
                                        {/* Comment */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="col-span-12 text-black">
                                                <p className="py-5 text-[17px] text-semibold ">
                                                    {endOfTermResults?.dos
                                                        ? toSentenceCase(
                                                              endOfTermResults?.dos,
                                                          )
                                                        : '--- ---'}
                                                </p>
                                            </Title>
                                        </div>
                                    </>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default SecondHalfEnd
