import { Card, Skeleton } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useMemo, useRef, useState } from 'react'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
// import html2canvas from 'html2canvas'
import { mergedArrays } from '../../../util/constant'
import {
    assessmentAtom,
    resultStatusAtom,
    resultStatusCheckAtom,
    scoreSettingsAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from '../../../util/store'
import { useView } from '../../../util/useView'
import Block from '../../ResultBlock'
import Heading from '../../ResultHeading'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'
import FirstHalfHeader from './FirstHalfHeader'
import _ from 'lodash'

const FirstHalf = () => {
    const setResultStatus = useSetAtom(resultStatusAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const setTeacherComment = useSetAtom(teacherCommentAtom)
    const [assessment, setAssessment] = useAtom(assessmentAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const resultChecked = useAtomValue(resultStatusCheckAtom)

    const [fakeLoading, setFakeLoading] = useState(false)
    const [loading, setLoading] = useState(false)

    // const resultStatus = useAtomValue(resultStatusAtom)
    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const { isStudent, user } = useDesignation()

    // const { user } = useSessionUser()
    const {
        getDynamicMidTermResult2: {
            data: mdR,
            isFetching: isFetchingMdR,
            refetch: refetchMdR,
        },
        getDynamicFirstAssessResult2: {
            data: fdR,
            isFetching: isFetchingFdR,
            refetch: refetchFdR,
        },
        getDynamicSecondAssessResult2: {
            data: sdR,
            isFetching: isFetchingSdR,
            refetch: refetchSdR,
        },
        getDynamicThirdAssessResult2: {
            data: tdR,
            isFetching: isFetchingTdR,
            refetch: refetchTdR,
        },
        getDynamicFourthAssessResult2: {
            data: ftdR,
            isFetching: isFetchingFtdR,
            refetch: refetchFtdR,
        },
        releaseResult,
        withholdResult,
    } = useView()

    // const allSubjects = subjects
    const allStudents =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.students
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.students
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.students
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? ftdR?.students
                  : mdR?.students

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
    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const allSubjects = allSub
    // const allSubjects = _?.sortBy(allSub, 'subject') as any[]
    const rs =
        tagValues?.assessment?.value === 'First Assessment'
            ? fdR?.results
            : tagValues?.assessment?.value === 'Second Assessment'
              ? sdR?.results
              : tagValues?.assessment?.value === 'Third Assessment'
                ? tdR?.results
                : tagValues?.assessment?.value === 'Fourth Assessment'
                  ? ftdR?.results
                  : mdR?.results

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    const resultData = rs as any
    const contentRef = useRef<HTMLDivElement>(null) // Reference for the content to print

    const is40 = scoreSettings?.is_default === 1
    // const maxScore =
    //     scoreSettings?.segments && scoreSettings?.segments?.length <= 2
    //         ? 40
    //         : 20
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

    const assessmentTitle =
        scoreSettings?.is_default === 1
            ? 'ASSESSMENT REPORT'
            : scoreSettings?.is_default === 0 &&
                tagValues?.assessment?.value === 'First Assessment'
              ? 'FIRST ASSESSMENT REPORT'
              : tagValues?.assessment?.value === 'Second Assessment'
                ? 'SECOND ASSESSMENT REPORT'
                : tagValues?.assessment?.value === 'Third Assessment'
                  ? 'THIRD ASSESSMENT REPORT'
                  : tagValues?.assessment?.value === 'Fourth Assessment'
                    ? 'FOURTH ASSESSMENT REPORT'
                    : 'ASSESSMENT REPORT'

    const generateFilename = () => {
        const student = newSelectedStudent
        const surname = (student?.surname || '')
            .replace(/\s+/g, '')
            .toUpperCase()
        const firstname = (student?.firstname || '')
            .replace(/\s+/g, '')
            .toUpperCase()
        const middlename = (student?.middlename || '')
            .replace(/\s+/g, '')
            .toUpperCase()
        let namePart =
            surname && firstname
                ? `${surname}-${firstname}`
                : surname || firstname
        if (middlename) namePart += `_${middlename}`
        const half = (tagValues?.period?.label || 'Half').replace(
            /\s+/g,
            '-',
        )
        const term = (tagValues?.term?.label || 'Term').replace(/\s+/g, '-')
        let session = (tagValues?.session?.label || 'Session').replace(
            /\s*[/_\s]+\s*/g,
            '-',
        )
        namePart = namePart.replace(/[^A-Z0-9-_]/gi, '')
        const halfSan = half.replace(/[^A-Za-z0-9-]/g, '')
        const termSan = term.replace(/[^A-Za-z0-9-]/g, '')
        session = session.replace(/[^0-9-]/g, '')
        let filename = `${namePart}_${halfSan}_${termSan}_${session}`
        filename = filename.replace(/_{2,}/g, '_').replace(/-{2,}/g, '-')
        filename = filename.replace(/^[_-]+|[_-]+$/g, '')
        if (!filename) filename = 'Result'
        return filename
    }

    const handlePrint = async () => {
        if (contentRef.current) {
            setLoading(true)
            const images = contentRef.current.querySelectorAll('img')
            await Promise.all(
                Array.from(images).map((img) => {
                    if (img.complete) return Promise.resolve()
                    return new Promise((resolve) => {
                        img.onload = img.onerror = resolve
                    })
                }),
            )
            const filename = generateFilename()
            const canvas = await html2canvas(contentRef.current, {
                useCORS: true,
            })
            const image = canvas.toDataURL('image/png')
            const link = document.createElement('a')
            link.href = image
            link.download = `${filename}.png`
            link.click()
            setLoading(false)
        }
    }

    const handlePrintPDF = async () => {
        if (contentRef.current) {
            setLoading(true)
            const images = contentRef.current.querySelectorAll('img')
            await Promise.all(
                Array.from(images).map((img) => {
                    if (img.complete) return Promise.resolve()
                    return new Promise((resolve) => {
                        img.onload = img.onerror = resolve
                    })
                }),
            )
            const filename = generateFilename()
            const canvas = await html2canvas(contentRef.current, {
                useCORS: true,
                scale: 2, // Higher quality for PDF
            })
            const imgData = canvas.toDataURL('image/png')
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            })
            const imgWidth = 210 // A4 width in mm
            const pageHeight = 295 // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width
            let heightLeft = imgHeight
            let position = 0

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
            heightLeft -= pageHeight

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight
                pdf.addPage()
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
                heightLeft -= pageHeight
            }

            pdf.save(`${filename}.pdf`)
            setLoading(false)
        }
    }

    const newSelectedStudent = isStudent ? user : selectedStudent
    const placeholder =
        newSelectedStudent?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const allFetchings =
        isFetchingMdR ||
        isFetchingFdR ||
        isFetchingSdR ||
        isFetchingTdR ||
        isFetchingFtdR ||
        releaseResult.isPending ||
        withholdResult.isPending ||
        fakeLoading

    // const merged = mergedArrays('first', subjects, assessment)

    const merged = useMemo(() => {
        return mergedArrays('first', allSubjects, assessment) ?? []
    }, [allSubjects, assessment])

    const totalMarks = useMemo(() => {
        return (
            merged?.reduce((acc, item) => acc + Number(item.assessment1), 0) ??
            0
        )
    }, [merged])

    const subjectsLength = merged?.length ?? 0
    // const studentsLength = students?.length ?? 0
    const averageScore = isNaN(totalMarks / subjectsLength)
        ? 0
        : (totalMarks / subjectsLength)?.toFixed(2)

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
        setAssessment(resultData?.results2)
        setTeacherComment(resultData?.teacher_comment)
        setResultStatus(resultData?.status)
        // setSchoolLogoUrl(user?.school?.schlogo)
    }, [selectedStudent, resultData?.results2, resultChecked, allFetchings])

    useEffect(() => {
        // refetchEndOfTermResult()
        if (is40) {
            refetchMdR()
        } else if (
            !is40 &&
            tagValues?.assessment?.value === 'First Assessment'
        ) {
            refetchFdR()
        } else if (
            !is40 &&
            tagValues?.assessment?.value === 'Second Assessment'
        ) {
            refetchSdR()
        } else if (
            !is40 &&
            tagValues?.assessment?.value === 'Third Assessment'
        ) {
            refetchTdR()
        } else if (
            !is40 &&
            tagValues?.assessment?.value === 'Fourth Assessment'
        ) {
            refetchFtdR()
        }
        // refetchMdr()
        setFakeLoading(true)
        setTimeout(() => {
            setFakeLoading(false)
        }, 1000)
    }, [])

    console.log({
        // user,
        // selectedStudent,
        // tagValues,
        // midtermResults,
        // subjects,
        // assessment,
        // resultData,
        // merged,
        // allSubjects,
        // resultStatus,
        // scoreSettings,
        // allStudents,
        mdR,
        sdR,
        fdR,
        tdR,
        // maxScore2,
        // maxScore,
    })

    // Scroll handlers for left/right buttons
    const scrollResultDiv = (direction: 'left' | 'right') => {
        const resultDiv = document.getElementById('result-div')
        if (!resultDiv) return
        if (direction === 'left') {
            resultDiv.scrollLeft = 0
        } else {
            resultDiv.scrollLeft = resultDiv.scrollWidth
        }
    }

    return (
        <Card
            header={{
                content: (
                    <FirstHalfHeader
                        subjectsLoading={subjectsLoading}
                        handlePrint={handlePrint}
                        handlePrintPDF={handlePrintPDF}
                        loading={loading}
                    />
                ),
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px] pt-[20px]">
                <div className="relative w-full">
                    {/* Scroll buttons */}
                    <div className="flex gap-2 absolute right-2 top-[-36px] z-10">
                        <div
                            className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow border border-gray-300 flex items-center justify-center"
                            title="Scroll left"
                            onClick={() => scrollResultDiv('left')}
                        >
                            {/* Left chevron icon */}
                            <svg
                                width="20"
                                height="20"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </div>
                        <div
                            className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow border border-gray-300 flex items-center justify-center"
                            title="Scroll right"
                            onClick={() => scrollResultDiv('right')}
                        >
                            {/* Right chevron icon */}
                            <svg
                                width="20"
                                height="20"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </div>
                    </div>
                    <div
                        id="result-div"
                        className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar"
                    >
                        {isStudent &&
                        assessment?.length === 0 &&
                        !allFetchings ? (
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
                                        isLoading={subjectsLoading}
                                    />
                                    {/* Academic Session */}
                                    <>
                                        {/* section heading */}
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
                                                    resultData?.class_name
                                                        ? resultData?.class_name
                                                        : '---'
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="NO. IN CLASS"
                                                value={
                                                    allStudents?.length ?? '---'
                                                }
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
                                                className="col-span-3"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TOTAL MARKS OBTAINABLE"
                                                value={
                                                    (maxScore as number) *
                                                    subjectsLength
                                                }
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
                                                value={averageScore}
                                                className="col-span-3"
                                                titleWrap={false}
                                            />
                                        </div>
                                    </>
                                    {/* Assessment report */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text={assessmentTitle} />
                                        </div>
                                        {/* subjects column titles */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* subjects */}
                                            <Title className="text-black bg-yellow-100/50 col-span-8">
                                                <p className="">SUBJECTS </p>
                                            </Title>
                                            {/* CA */}
                                            <div className="col-span-4 grid grid-cols-4">
                                                <Title className="text-black  col-span-4 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
                                                        {/* <hr className="text-black bg-black h-[3px]" /> */}
                                                        <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                            {maxScore}
                                                        </p>
                                                    </div>
                                                </Title>
                                                {/* <Title className="text-black  col-span-1 px-0 py-0">
                                                    <div className="flex flex-col w-full ">
                                                        <p className="bg-yellow-100/50">
                                                            CA
                                                        </p>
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
                                                </Title> */}
                                            </div>
                                        </div>
                                        {/* subjects row values*/}
                                        {!subjectsLoading &&
                                            merged?.map((rs, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="w-full grid grid-cols-12"
                                                    >
                                                        {/* subjects name */}
                                                        <Title
                                                            text={rs.subject}
                                                            titleWrap={false}
                                                            className="col-span-8 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                        />
                                                        {/* CA value*/}
                                                        <div className="col-span-4 grid grid-cols-4">
                                                            <Title className="text-black  col-span-4 px-0 py-0">
                                                                <p className=" text-[14px]/[15px] flex items-center w-full h-full justify-center ">
                                                                    {
                                                                        rs.assessment1
                                                                    }
                                                                </p>
                                                            </Title>
                                                            {/* <Title className="text-black  col-span-1 px-0 py-0">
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
                                                            </Title> */}
                                                        </div>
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
                                                            <Skeleton className="col-span-8 border border-black h-[30px] rounded-none" />
                                                            {/* CA value*/}
                                                            <div className="col-span-4 grid grid-cols-4">
                                                                <Skeleton className="col-span-4 border border-black h-[30px] rounded-none" />
                                                                {/* <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" />
                                                                <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" /> */}
                                                            </div>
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
                                                                className="col-span-8 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                            {/* CA value*/}
                                                            <div className="col-span-4 grid grid-cols-4">
                                                                <Skeleton
                                                                    className="col-span-4 border border-black h-[30px] rounded-none"
                                                                    animation={
                                                                        false
                                                                    }
                                                                />
                                                                {/* <Skeleton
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
                                                                /> */}
                                                            </div>
                                                        </div>
                                                    )
                                                },
                                            )}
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
                                                        {resultData?.teacher_comment
                                                            ? resultData?.teacher_comment
                                                            : 'No comment'}
                                                    </p>
                                                    <div className=" w-full flex justify-between">
                                                        {resultData?.teachers?.map(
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
                                                                                className="h-[70px] w-[100px] object-fit mix-blend-multiply "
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
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    )
}

export default FirstHalf
