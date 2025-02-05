import { Avatar, Card, Checkbox, Skeleton } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef, useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import { useReactToPrint } from 'react-to-print'
import {
    abbreviateSubject,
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
    resultStatusAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import FirstHalfHeader from './FirstHalfHeader'
import Heading from '../../ResultHeading'
import Block from '../../ResultBlock'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'

const FirstHalf = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const {
        getStudentByClassName: {
            data: students,
            // isFetching: isFetchingStudents,
        },
        getResultType: {
            data: resultTypeData,
            // isFetching: isFetchingResultType,
        },
    } = useView()

    const data = results?.map((rs) => {
        return {
            name: abbreviateSubject(rs.name),
            data: rs.total,
        }
    })

    const { user } = useSessionUser()
    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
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
        isFetchingMidtermResults ||
        releaseResult.isPending ||
        withholdResult.isPending

    const totalMarks =
        midtermResults?.results?.reduce(
            (acc, item) => acc + Number(item.score),
            0,
        ) ?? 0

    const subjectsLength = computedSubjects?.length ?? 0
    const studentsLength = students?.length ?? 0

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
        user,
        data,
        selectedStudent,
        tagValues,
        computedSubjects,
        midtermResults,
        subjects,
        resultTypeData,
    })

    return (
        <Card
            header={{
                content: (
                    <FirstHalfHeader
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
                                        <Heading
                                            text={`${tagValues?.session?.label} ACADEMIC SESSION`}
                                        />
                                    </div>
                                    {/* Row 1 */}
                                    <div className="w-full grid grid-cols-12">
                                        <Block
                                            title="STUDENT'S NAME"
                                            value={`${selectedStudent?.surname}, ${selectedStudent?.firstname} ${selectedStudent?.middlename}`}
                                            className="col-span-3"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="ADMISSION NUMBER"
                                            value={
                                                selectedStudent?.admission_number
                                            }
                                            className="col-span-2"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="GENDER"
                                            value={toSentenceCase(
                                                selectedStudent?.gender,
                                            )}
                                            className="col-span-1"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="SESSION"
                                            value={tagValues?.session?.label}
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
                                                midtermResults?.class_name
                                                    ? midtermResults?.class_name
                                                    : '---'
                                            }
                                            className="col-span-2"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="NO. IN CLASS"
                                            value={studentsLength}
                                            className="col-span-1"
                                            titleWrap={false}
                                        />
                                    </div>
                                    {/* Row 2 */}
                                    <div className="w-full grid grid-cols-12">
                                        <Block
                                            title="TOTAL SUBJECT"
                                            value={subjectsLength}
                                            className="col-span-3"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="TOTAL MARKS OBTAINABLE"
                                            value={40 * subjectsLength}
                                            className="col-span-3"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="TOTAL MARKS OBTAINED"
                                            value={totalMarks}
                                            className="col-span-3"
                                            titleWrap={false}
                                        />
                                        <Block
                                            title="AVERAGE SCORE"
                                            value={(
                                                totalMarks / subjectsLength
                                            )?.toFixed(2)}
                                            className="col-span-3"
                                            titleWrap={false}
                                        />
                                    </div>
                                </>
                                {/* Assessment report */}
                                <>
                                    {/* Heading */}
                                    <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                        <Heading text="ASSESSMENT REPORT" />
                                    </div>
                                    {/* subjects column titles */}
                                    <div className="w-full grid grid-cols-12">
                                        {/* subjects */}
                                        <Title className="text-black bg-yellow-100/50 col-span-6">
                                            <p className="">SUBJECTS </p>
                                        </Title>
                                        {/* CA */}
                                        <div className="col-span-6 grid grid-cols-4">
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        CA
                                                    </p>
                                                    {/* <hr className="text-black bg-black h-[3px]" /> */}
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
                                                    {/* <hr className="text-black bg-black h-[3px]" /> */}
                                                    <p className=" text-white border-t-[2px] border-black">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50 ">
                                                        CA
                                                    </p>
                                                    {/* <hr className="text-black bg-black h-[3px]" /> */}
                                                    <p className=" text-white border-t-[2px] border-black">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        CA
                                                    </p>
                                
                                                    <p className=" text-white border-t-[2px] border-black ">
                                                        40
                                                    </p>
                                                </div>
                                            </Title>
                                        </div>
                                    </div>
                                    {/* subjects row values*/}
                                    {!subjectsLoading &&
                                        midtermResults?.results?.map((rs, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-full grid grid-cols-12"
                                                >
                                                    {/* subjects name */}
                                                    <Title
                                                        text={rs.subject}
                                                        titleWrap={false}
                                                        className="col-span-6 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                    />
                                                    {/* CA value*/}
                                                    <div className="col-span-6 grid grid-cols-4">
                                                        <Title className="text-black  col-span-1 px-0 py-0">
                                                            <p className="bg-lime-200/20 text-[14px]/[15px] flex items-center w-full h-full justify-center ">
                                                                {rs.score}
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
                                                        <Title className="text-black   col-span-1 px-0 py-0">
                                                            <p className=" text-white text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                                0
                                                            </p>
                                                        </Title>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    {subjectsLoading &&
                                        Array.from(new Array(10))?.map((rs, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-full grid grid-cols-12"
                                                >
                                                    {/* subjects name */}
                                                    <Skeleton className="col-span-6 border border-black h-[30px] rounded-none" />
                                                    {/* CA value*/}
                                                    <div className="col-span-6 grid grid-cols-4">
                                                        <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                        <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                        <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                        <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    {!subjectsLoading &&
                                        Boolean(midtermResults?.results) ===
                                            false &&
                                        Array.from(new Array(10))?.map((rs, i) => {
                                            return (
                                                <div
                                                    key={i}
                                                    className="w-full grid grid-cols-12"
                                                >
                                                    {/* subjects name */}
                                                    <Skeleton
                                                        className="col-span-6 border border-black h-[30px] rounded-none"
                                                        animation={false}
                                                    />
                                                    {/* CA value*/}
                                                    <div className="col-span-6 grid grid-cols-4">
                                                        <Skeleton
                                                            className="col-span-1 border border-black h-[30px] rounded-none"
                                                            animation={false}
                                                        />
                                                        <Skeleton
                                                            className="col-span-1 border border-black h-[30px] rounded-none"
                                                            animation={false}
                                                        />
                                                        <Skeleton
                                                            className="col-span-1 border border-black h-[30px] rounded-none"
                                                            animation={false}
                                                        />
                                                        <Skeleton
                                                            className="col-span-1 border border-black h-[30px] rounded-none"
                                                            animation={false}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        })}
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
                                                    {midtermResults?.teacher_comment
                                                        ? midtermResults?.teacher_comment
                                                        : 'No comment'}
                                                </p>
                                                <div className=" w-full flex justify-between">
                                                    {midtermResults?.teachers?.map(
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
                                                                    <p className="border-t-[2px] border-black text-[17px]">
                                                                        {ts.name}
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
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default FirstHalf
