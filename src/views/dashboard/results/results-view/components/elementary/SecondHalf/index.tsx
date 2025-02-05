import { Card, Checkbox } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import { useReactToPrint } from 'react-to-print'
import {
    activities,
    affectiveDevelopment,
    gradingPoints,
    keyRating,
    psychomotorDevelopment,
    ratings,
    results,
} from '../../../util/constant'
import { useView } from '../../../util/hook'
import {
    computedSubjectsAtom,
    computedSubjectsAtom2,
    resultStatusAtom,
    resultStatusAtom2,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    subjectsLoadingAtom2,
    tagValuesAtom,
    teacherCommentAtom,
    teacherCommentAtom2,
} from '../../../util/store'
import Block from '../../ResultBlock'
import Heading from '../../ResultHeading'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'
import SecondHalfHeader from './SecondHalfHeader'

const SecondHalf = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom2)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom2)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    // const data = results?.map((rs) => {
    //     return {
    //         name: abbreviateSubject(rs.name),
    //         data: rs.total,
    //     }
    // })

    const [state] = useState({
        series: [
            {
                name: 'Total Score', // Tooltip title
                data: results?.map((rs) => {
                    return rs.total
                }),
            },
        ],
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
                categories: results?.map((rs) => {
                    return [rs.name]
                }),
                labels: {
                    style: {
                        colors: ['#000'],
                        fontSize: '12px',
                    },
                },
            },
        },
    })

    const { user } = useSessionUser()


    const {
        getStudentByClassName: {
            data: students,
            // isFetching: isFetchingStudents,
        },
        getResultType: {
            data: resultTypeData,
            // isFetching: isFetchingResultType,
        },
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
        },
        getEndOfTermResult: {
            data: getEndOfTermResults,
            isFetching: isFetchingEndOfTermResults,
        },
        releaseResult,
        withholdResult,
    } = useView()

    const contentRef = useRef<HTMLDivElement>(null) // Reference for the content to print

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: `Schoolmates_result`,
    })

    const placeholder =
        selectedStudent?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const allFetchings =
        isFetchingSubjects ||
        isFetchingEndOfTermResults ||
        releaseResult.isPending ||
        withholdResult.isPending

        const totalMarks =
        getEndOfTermResults?.results?.reduce(
            (acc, item) => acc + Number(item.score),
            0,
        ) ?? 0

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
        // setSchoolLogoUrl(user?.school?.schlogo)
    }, [selectedStudent, midtermResults?.results2, allFetchings])
    console.log({
        scoreType,
        computedSubjects,
        subjects,
    })
    return (
        <Card
            header={{
                content: (
                    <SecondHalfHeader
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
                        <div
                            ref={contentRef}
                            className="min-w-[1250px]  p-[10px] "
                        >
                            <div className="border border-black">
                                {/* School details */}
                                <SchoolHeader
                                    user={user}
                                    selectedStudent={selectedStudent}
                                    placeholder={placeholder}
                                />
                                {/* Academic Session */}
                                <>
                                    <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                        <Heading text="2024/2025 ACADEMIC SESSION" />
                                    </div>
                                    {/* Row 1 */}
                                    <div className="w-full grid grid-cols-12">
                                        <Block
                                            title="STUDENT'S NAME"
                                            value={`${selectedStudent?.surname}, ${selectedStudent?.firstname} ${selectedStudent?.middlename}`}
                                            className="col-span-3"
                                        />
                                        <Block
                                            title="GENDER"
                                            value={toSentenceCase(
                                                selectedStudent?.gender,
                                            )}
                                            className="col-span-1"
                                        />
                                        <Block
                                            title="TERM"
                                            value="First"
                                            className="col-span-1"
                                        />
                                        <Block
                                            title="SESSION"
                                            value="2024/2025"
                                            className="col-span-1"
                                        />
                                        <Block
                                            title="CLASS"
                                            value="7 Diamond"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="TOTAL SUBJECT"
                                            value="14"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="ADMISSION NUMBER"
                                            value="ESC/021/0052"
                                            className="col-span-2"
                                        />
                                    </div>
                                    {/* Row 2 */}
                                    <div className="w-full grid grid-cols-12">
                                        <Block
                                            title="NUMBER IN CLASS"
                                            value="15"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="TOTAL MARKS OBTAINABLE"
                                            value="1500"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="TOTAL MARKS OBTAINED"
                                            value="977"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="STUDENT'S AVERAGE"
                                            value="65.13"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="CLASS AVERAGE"
                                            value="Passed"
                                            className="col-span-2"
                                        />
                                        <Block
                                            title="POSITION"
                                            value="13th"
                                            className="col-span-1"
                                        />
                                        <Block
                                            title="STATUS"
                                            value="Passed"
                                            className="col-span-1"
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
                                        <Block value="122" className="col-span-2">
                                            <p className="text-black text-[14px]/[16px] py-1">
                                                NUMBER OF TIMES <br /> SCHOOL OPENED
                                            </p>
                                        </Block>
                                        <Block value="122" className="col-span-2">
                                            <p className="text-black text-[14px]/[16px] py-1">
                                                NUMBER OF <br /> TIMES PRESENT
                                            </p>
                                        </Block>
                                        <Block value="0" className="col-span-2">
                                            <p className="text-black text-[14px]/[16px] py-1">
                                                NUMBER OF <br /> TIMES ABSENT
                                            </p>
                                        </Block>
                                        <Block
                                            value="January 10, 2022"
                                            className="col-span-2"
                                        >
                                            <p className="text-black text-[14px]/[16px] py-1">
                                                SECOND TERM <br /> BEGAN
                                            </p>
                                        </Block>
                                        <Block
                                            value="April 7, 2022"
                                            className="col-span-2"
                                        >
                                            <p className="text-black text-[14px]/[16px] py-1">
                                                SECOND TERM <br /> ENDS
                                            </p>
                                        </Block>
                                        <Block
                                            value="April 27, 2022"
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
                                                    <hr className="text-black bg-black h-[2px]" />
                                                    <p className="bg-yellow-100/50">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        CA
                                                    </p>
                                                    <hr className="text-black bg-black h-[2px]" />
                                                    <p className="bg-white text-white">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        CA
                                                    </p>
                                                    <hr className="text-black bg-black h-[2px]" />
                                                    <p className="bg-white text-white">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        CA
                                                    </p>
                                                    <hr className="text-black bg-black h-[2px]" />
                                                    <p className="bg-white text-white">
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
                                                <hr className="text-black bg-black h-[2px]" />
                                                <p className="bg-yellow-100/50">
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
                                                <hr className="text-black bg-black h-[2px]" />
                                                <p className="bg-yellow-100/50">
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
                                                <hr className="text-black bg-black h-[2px]" />
                                                <p className="bg-yellow-100/50">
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
                                    {results?.map((rs) => {
                                        return (
                                            <div
                                                key={rs.id}
                                                className="w-full grid grid-cols-12"
                                            >
                                                {/* subjects name */}
                                                <Title
                                                    text={rs.name}
                                                    titleWrap={false}
                                                    className="col-span-4 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                />
                                                {/* CA value*/}
                                                <div className="col-span-2 grid grid-cols-4">
                                                    <Title className="text-black  col-span-1 px-0 py-0">
                                                        <p className="bg-lime-200/20 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                            {rs.ca}
                                                        </p>
                                                    </Title>
                                                    <Title className="text-black  col-span-1 px-0 py-0">
                                                        <p className="bg-white text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                            0
                                                        </p>
                                                    </Title>
                                                    <Title className="text-black  col-span-1 px-0 py-0">
                                                        <p className="bg-white text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                            0
                                                        </p>
                                                    </Title>
                                                    <Title className="text-black  col-span-1 px-0 py-0">
                                                        <p className="bg-white text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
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
                                                    text={rs.classAverage}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-lime-200/20"
                                                />
                                                {/* grade value */}
                                                <Title
                                                    text={rs.grade}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-lime-200/20"
                                                />
                                                {/* subject position value */}
                                                <Title
                                                    text={rs.subjectPosition}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-lime-200/20"
                                                />
                                                {/* remark value */}
                                                <Title
                                                    text={rs.Remark}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-lime-200/20"
                                                />
                                            </div>
                                        )
                                    })}
                                    {/* Academic rating */}
                                    <div className="w-full grid grid-cols-12">
                                        <div className="col-span-6 flex flex-col">
                                            <Title
                                                text="Academic Rating"
                                                titleWrap={false}
                                                className="col-span-6 px-2 text-black bg-lime-200 uppercase"
                                            />
                                            <div className="grid grid-cols-3">
                                                {ratings?.map((rt) => {
                                                    return (
                                                        <Title
                                                            key={rt.remark}
                                                            titleWrap={false}
                                                            className="col-span-1 px-2 text-black  uppercase"
                                                        >
                                                            <p className="py-8">
                                                                {rt.grade}:-{' '}
                                                                {rt.range}
                                                                <br /> ({rt.remark})
                                                            </p>
                                                        </Title>
                                                    )
                                                })}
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
                                                {gradingPoints?.map((gp) => {
                                                    return (
                                                        <div
                                                            key={gp.key}
                                                            className="grid grid-cols-4 "
                                                        >
                                                            <Title
                                                                text={gp.range}
                                                                titleWrap={false}
                                                                className="col-span-1 px-2 text-black font-normal  border-0"
                                                            />
                                                            <Title
                                                                text={gp.remark}
                                                                titleWrap={false}
                                                                className="col-span-1 px-2 text-black font-normal   border-0"
                                                            />
                                                            <Title
                                                                text={gp.points}
                                                                titleWrap={false}
                                                                className="col-span-1 px-2 text-black font-normal  border-0"
                                                            />
                                                            <Title
                                                                text={gp.key}
                                                                titleWrap={false}
                                                                className="col-span-1 px-2 text-black  font-normal border-0"
                                                            />
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </>
                                {/* Pupil's monitoring */}
                                <>
                                    {/* Heading */}
                                    <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                        <Heading text="PUPIL'S MONITORING DATA" />
                                    </div>
                                    <div className="w-full grid grid-cols-12">
                                        {/* psychomotor Development */}
                                        <div className="col-span-4 ">
                                            <div className="flex flex-col">
                                                {/* Heading */}
                                                <div className="grid grid-cols-12">
                                                    <Title className="text-black bg-yellow-100/50 col-span-10">
                                                        <p className="h-[50px] flex justify-center items-center">
                                                            PSYCHOMOTOR DEVELOPMENT{' '}
                                                        </p>
                                                    </Title>
                                                    <Title className="text-black bg-yellow-100/50 col-span-2">
                                                        <p className="h-[50px] flex justify-center items-center">
                                                            SCORE
                                                        </p>
                                                    </Title>
                                                </div>
                                                {/* Details */}
                                                {psychomotorDevelopment?.map(
                                                    (pd) => {
                                                        return (
                                                            <div
                                                                key={pd.id}
                                                                className="grid grid-cols-12"
                                                            >
                                                                <Title className="text-black  col-span-10">
                                                                    <p className="py-2 flex w-full px-5 ">
                                                                        {pd.name}
                                                                    </p>
                                                                </Title>
                                                                <Title className="text-black  col-span-2">
                                                                    <p className="py-2">
                                                                        {pd.value}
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
                                                            KEY TO RATING ON <br />{' '}
                                                            OBSERVABLE BEHAVIOUR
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
                                                            <Title className="text-black font-normal col-span-10 ">
                                                                <p className="py-2 flex w-full px-5">
                                                                    {kr.grade} -{' '}
                                                                    {kr.name}
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black font-normal col-span-2">
                                                                <p className="py-2">
                                                                    {kr.value}
                                                                </p>
                                                            </Title>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                        {/* Affective Development */}
                                        <div className="col-span-4 ">
                                            <div className="flex flex-col">
                                                {/* Heading */}
                                                <div className="grid grid-cols-12">
                                                    <Title className="text-black bg-yellow-100/50 col-span-10">
                                                        <p className="h-[50px] flex justify-center items-center">
                                                            AFFECTIVE DEVELOPMENT
                                                        </p>
                                                    </Title>
                                                    <Title className="text-black bg-yellow-100/50 col-span-2">
                                                        <p className="h-[50px] flex justify-center items-center">
                                                            SCORE
                                                        </p>
                                                    </Title>
                                                </div>
                                                {/* Details */}
                                                {affectiveDevelopment?.map((ad) => {
                                                    return (
                                                        <div
                                                            key={ad.id}
                                                            className="grid grid-cols-12"
                                                        >
                                                            <Title className="text-black  col-span-10">
                                                                <p className="py-2 flex w-full px-5">
                                                                    {ad.name}
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black  col-span-2">
                                                                <p className="py-2">
                                                                    {ad.value}
                                                                </p>
                                                            </Title>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </>
                                {/* Extra Curricular Activities */}
                                <>
                                    {/* Heading */}
                                    <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                        <Heading text="EXTRA CURRICULAR ACTIVITIES" />
                                    </div>
                                    {/* Details */}
                                    <div className="w-full grid grid-cols-12">
                                        <div className="col-span-12 grid grid-cols-6">
                                            {activities?.map((at) => {
                                                return (
                                                    <Title
                                                        key={at.id}
                                                        titleWrap={true}
                                                        className="col-span-1 px-2 text-black  uppercase"
                                                    >
                                                        <div className="flex flex-col items-center justify-center space-y-2 py-6">
                                                            <p className="">
                                                                {at.name}
                                                            </p>
                                                            <Checkbox
                                                                checked={at.value}
                                                                checkboxClass="text-green-500"
                                                            />
                                                        </div>
                                                    </Title>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </>
                                {/* Chart Report */}
                                <>
                                    {/* Heading */}
                                    <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                        <Heading text="CHART REPORT" />
                                    </div>
                                    <div className="w-full flex items-center justify-center  border border-black py-0">
                                        <ReactApexChart
                                            options={state.options}
                                            series={state.series}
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
                                            <div className="pt-8 pb-3 w-full flex justify-start">
                                                <div className="flex flex-col items-start">
                                                    <p className=" text-[17px] font-normal italic  w-full">
                                                        Good job done by this
                                                        student.
                                                    </p>
                                                    <img
                                                        src="/img/others/sig2.jpg"
                                                        alt=""
                                                        className="h-[70px] w-fit mix-blend-multiply "
                                                    />
                                                    <p className="border-t-[2px] border-black text-[17px]">
                                                        Mr Chibueze John
                                                    </p>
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
                                            <div className="pt-8 pb-3 w-full flex justify-end">
                                                <div className="flex flex-col items-end">
                                                    <p className=" text-[17px] font-normal italic  w-full">
                                                        Nice job done by this
                                                        student.
                                                    </p>
                                                    <img
                                                        src="/img/others/sig2.jpg"
                                                        alt=""
                                                        className="h-[70px] w-fit mix-blend-multiply "
                                                    />
                                                    <p className="border-t-[2px] border-black text-[17px]">
                                                        Mrs Nelly John
                                                    </p>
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
                                                Mr Precious Emenike
                                            </p>
                                        </Title>
                                    </div>
                                </>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default SecondHalf
