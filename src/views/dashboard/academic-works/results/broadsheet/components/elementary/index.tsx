import { Card, Spinner } from '@/components/ui'
// import { fillMissingSubjects } from '@/utils/logics'
import { StudentD, toSentenceCase, trimText } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useThemeStore } from '@/store/themeStore'
import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas-pro'
import { useReactToPrint } from 'react-to-print'
// import jsPDF from 'jspdf'
// import Heading from '../../../results-view/components/ResultHeading'
// import Title from '../../../results-view/components/ResultTitle'
import { useBroadSheet } from '../../util/useBroadSheet'
import SchoolHeader from '../SchoolHeader'
import Header from './Header'
import Heading from '../../../view/components/ResultHeading'
import Title from '../../../view/components/ResultTitle'
import { getScoreRemark } from '../../../view/util/constant'
import { useAtom } from 'jotai'
import { tagValuesAtom } from '../../util/store'
// import { getScoreRemark } from '../../../results-view/util/constant'

const Elementary = () => {
    const setSideNavCollapse = useThemeStore((state) => state.setSideNavCollapse)
    const contentRef = useRef<HTMLDivElement>(null)

    const { user, mergedClass, isAdminPrincipal } = useDesignation()

    // Auto-collapse sidebar when component mounts for better view space
    useEffect(() => {
        setSideNavCollapse(true)
    }, [setSideNavCollapse])

    const [tagValues] = useAtom(tagValuesAtom)

    const classNs = mergedClass

    const finalClass = isAdminPrincipal
        ? tagValues.class?.label
        : toSentenceCase(classNs)

    const classN = mergedClass

    const [loading, setLoading] = useState(false)

    const generateFilename = () => {
        const classN = (finalClass || 'CLASS')
            .replace(/\s+/g, '-')
            .toUpperCase()
        const half = (tagValues?.period?.label || 'Half').replace(
            /\s+/g,
            '-',
        )
        const term = (tagValues?.term?.label || 'Term').replace(/\s+/g, '-')
        let session = (tagValues?.session?.label || 'Session').replace(
            /\s*[/_\s]+\s*/g,
            '-',
        )
        // Sanitize
        const classSan = classN.replace(/[^A-Z0-9-]/gi, '')
        const halfSan = half.replace(/[^A-Za-z0-9-]/g, '')
        const termSan = term.replace(/[^A-Za-z0-9-]/g, '')
        session = session.replace(/[^0-9-]/g, '')
        // Join in order: class, half, term, session
        let filename = `${classSan}_${halfSan}_${termSan}_${session}`
        filename = filename.replace(/_{2,}/g, '_').replace(/-{2,}/g, '-')
        filename = filename.replace(/^[_-]+|[_-]+$/g, '')
        if (!filename) filename = 'Broadsheet'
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

    const handlePrintPDF = useReactToPrint({
        contentRef,
        documentTitle: `Broadsheet - ${generateFilename()}`,
        onBeforePrint: () => {
            console.log('PDF button clicked')
            console.log('contentRef.current:', contentRef.current)
            setLoading(true)
            return Promise.resolve()
        },
        onAfterPrint: () => {
            console.log('Print dialog closed')
            setTimeout(() => setLoading(false), 100)
        },
        onPrintError: (error) => {
            console.error('Print error:', error)
            setLoading(false)
        },
    })

    // const { user, mergedClass } = useDesignation()

    // const classN = user?.class_assigned ? user?.class_assigned : user.class

    // const dataResults =

    const {
        getBroadSheet: { data, isFetching },
        getScoreGrading: {
            data: scoreGradingData,
            isFetching: isFetchingScoreGrading,
        },
        getStudentByClassName: {
            data: studentData,
            isFetching: isFetchingStudent,
        },
    } = useBroadSheet()

    const results =
        data?.results.length === 0 || studentData?.length === 0
            ? []
            : data?.results?.filter((res) =>
                  studentData?.some(
                      (st) => Number(st.id) === Number(res?.student_id),
                  ),
              )

    // const filteredResults = result

    const subs = results && results[0]?.results

    function calculateTotalAndAverage(
        student: {
            totalScore?: number
            averageScore?: number
            totalSubjects?: number
            grade?: string
        } & StudentD,
    ) {
        const totalScoreSum = student.results.reduce(
            (sum, result) => sum + result.total_score,
            0,
        )
        const checkResult = student.results.filter(
            (subject) => subject.total_score > 0,
        )

        const checkResultLength = checkResult?.length

        const averageScore = totalScoreSum / checkResultLength
        const totalSubjects = checkResultLength
        student.totalScore = totalScoreSum
        student.averageScore = Number(averageScore.toFixed(0))
        student.totalSubjects = totalSubjects

        student.results.sort((resultA, resultB) => {
            const firstWordA = resultA.subject.split(' ')[0].toUpperCase()
            const firstWordB = resultB.subject.split(' ')[0].toUpperCase()

            if (firstWordA < firstWordB) {
                return -1
            }
            if (firstWordA > firstWordB) {
                return 1
            }

            return 0
        })

        // console.log({ totalSubjects, checkResultLength, r: student.results });

        return student
    }

    const updatedStudentsData = results?.map((rs) => {
        return calculateTotalAndAverage(rs)
    })

    const allFetching =
        isFetching || isFetchingScoreGrading || isFetchingStudent

    console.log({
        data,
        subs,
        // subs2,
        // fm,
        updatedStudentsData,
        scoreGradingData,
        studentData,
        results,
        finalClass,
        // st: subs?.length !== 0 && subs[4]?.subject?.split(' ')?.length,
    })

    return (
        <Card
            header={{
                content: (
                    <Header
                        subjectsLoading={allFetching}
                        handlePrint={handlePrint}
                        handlePrintPDF={handlePrintPDF}
                        loading={loading}
                    />
                ),
                bordered: false,
            }}
        >
            {allFetching && (
                <div className="flex justify-center items-center w-full min-h-[45vh] md:min-h-[60vh]">
                    <Spinner className="" size={40} />
                </div>
            )}
            {!allFetching && (
                <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px] pt-[20px]">
                    <div className="relative w-full">
                        {/* Scroll buttons */}
                        <div className="flex gap-2 absolute right-2 top-[-36px] z-10">
                            <div
                                className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow border border-gray-300 flex items-center justify-center"
                                title="Scroll left"
                                onClick={() => {
                                    const resultDiv =
                                        document.getElementById('result-div')
                                    if (resultDiv) resultDiv.scrollLeft = 0
                                }}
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
                                onClick={() => {
                                    const resultDiv =
                                        document.getElementById('result-div')
                                    if (resultDiv)
                                        resultDiv.scrollLeft =
                                            resultDiv.scrollWidth
                                }}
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
                            {data?.results?.length === 0 ? (
                                <div className="w-full flex min-h-[50vh] md:min-h-[60vh] my-auto justify-center items-center">
                                    <div className="flex flex-col items-center space-y-3">
                                        <img
                                            src="/img/others/404.png"
                                            className="h-[150px] md:h-[150px] w-fit object-contain"
                                        />
                                        <p className="text-[16px] md:text-[20px] font-bold">
                                            No Record Found
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    ref={contentRef}
                                    className="min-w-[1550px] p-[10px]"
                                >
                                    <div className="border border-black">
                                        <SchoolHeader
                                            user={user}
                                            classN={classN}
                                        />
                                    </div>
                                    <>
                                        {/* Broad sheet Title */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading
                                                text={`${finalClass ? finalClass : `XXX-XXX`} - (${tagValues?.term?.label ? tagValues?.term?.label : `XXX-XXX`} - ${tagValues?.session?.label ? tagValues?.session?.label : `XXX-XXX`}) - BROADSHEET`}
                                            />
                                        </div>

                                        {subs?.length !== 0 &&
                                            updatedStudentsData?.length !==
                                                0 && (
                                                <>
                                                    {
                                                        <div className="w-full grid grid-cols-12">
                                                            <Title className="px-0 py-0 text-[12px] col-span-1">
                                                                <div className="flex flex-col w-full">
                                                                    <p className="bg-yellow-100/50 text-black flex items-center justify-center p-2 h-[150px]">
                                                                        S/N
                                                                    </p>
                                                                </div>
                                                            </Title>
                                                            <Title className="  px-0 py-0 text-[12px] w-full col-span-1">
                                                                <div className="flex flex-col w-full">
                                                                    <p className="bg-yellow-100/50 text-black flex items-center justify-center p-2 h-[150px]">
                                                                        NAMES
                                                                    </p>
                                                                </div>
                                                            </Title>
                                                            <div className="flex  w-full col-span-7">
                                                                {subs?.length !==
                                                                    0 &&
                                                                    subs?.map(
                                                                        (
                                                                            sub,
                                                                            index,
                                                                        ) => (
                                                                            <Title
                                                                                key={
                                                                                    index
                                                                                }
                                                                                className=" px-0 py-0 text-[12px] flex-[1] bg-yellow-100/50"
                                                                            >
                                                                                <div className="flex items-center justify-center w-full h-[150px]">
                                                                                    {sub.subject?.split(
                                                                                        ' ',
                                                                                    )
                                                                                        ?.length ===
                                                                                        1 && (
                                                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                                                {trimText(
                                                                                                    sub.subject?.toUpperCase(),
                                                                                                    12,
                                                                                                )}
                                                                                            </p>
                                                                                        </div>
                                                                                    )}
                                                                                    {sub.subject?.split(
                                                                                        ' ',
                                                                                    )
                                                                                        ?.length >
                                                                                        1 && (
                                                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                                                            <div className="absolute">
                                                                                                <p className=" text-black  text-[12px]/[14px] text-center flex items-center justify-center p-0 w-full ">
                                                                                                    {trimText(
                                                                                                        sub.subject
                                                                                                            ?.split(
                                                                                                                ' ',
                                                                                                            )[0]
                                                                                                            ?.toUpperCase(),
                                                                                                        12,
                                                                                                        '...',
                                                                                                    )}
                                                                                                </p>
                                                                                                <p className=" text-black text-[12px]/[14px] whitespace-pre-wrap text-center flex items-center justify-center p-0 w-full ">
                                                                                                    {trimText(
                                                                                                        sub.subject
                                                                                                            ?.split(
                                                                                                                ' ',
                                                                                                            )[1]
                                                                                                            ?.toUpperCase(),
                                                                                                        12,
                                                                                                        '...',
                                                                                                    )}
                                                                                                </p>
                                                                                            </div>
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                                                            </Title>
                                                                        ),
                                                                    )}
                                                            </div>
                                                            <Title className="  px-0 py-0 text-[12px] col-span-1">
                                                                <div className="flex flex-col w-full">
                                                                    <p className="bg-yellow-100/50 text-black p-2 h-[150px] flex items-center justify-center">
                                                                        TOTAL
                                                                    </p>
                                                                </div>
                                                            </Title>
                                                            <Title className="  px-0 py-0 text-[12px] col-span-1">
                                                                <div className="flex flex-col w-full">
                                                                    <p className="bg-yellow-100/50 text-black p-2 h-[150px] flex items-center justify-center">
                                                                        AVG.
                                                                    </p>
                                                                </div>
                                                            </Title>
                                                            <Title className=" px-0 py-0 text-[12px] col-span-1">
                                                                <div className="flex flex-col w-full">
                                                                    <p className="bg-yellow-100/50 text-black p-2 h-[150px] flex items-center justify-center">
                                                                        GRADE
                                                                    </p>
                                                                </div>
                                                            </Title>
                                                        </div>
                                                    }
                                                    {updatedStudentsData?.map(
                                                        (us, i) => {
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="w-full grid grid-cols-12"
                                                                >
                                                                    <Title className="px-0 col-span-1 py-0 text-[12px] text-black ">
                                                                        <div className="flex flex-col w-full">
                                                                            <p className="bg-white flex items-center justify-center p-2 h-[50px]">
                                                                                {i +
                                                                                    1}
                                                                            </p>
                                                                        </div>
                                                                    </Title>
                                                                    <Title className="col-span-1  px-0 py-0 text-[12px]/[14px] text-black">
                                                                        <div className="flex flex-col w-full">
                                                                            <p className="bg-white flex items-center justify-center p-2 h-[50px]">
                                                                                {us?.student_fullname?.toUpperCase()}
                                                                            </p>
                                                                        </div>
                                                                    </Title>
                                                                    <div className="flex w-full col-span-7">
                                                                        {us?.results?.map(
                                                                            (
                                                                                sub,
                                                                                index,
                                                                            ) => (
                                                                                <Title
                                                                                    key={
                                                                                        index
                                                                                    }
                                                                                    className=" px-0 py-0 text-[12px] flex-[1]  text-black"
                                                                                >
                                                                                    <div className="flex flex-col w-full">
                                                                                        <p className="bg-white w-full flex items-center justify-center p-2 h-[50px]">
                                                                                            {
                                                                                                sub?.total_score
                                                                                            }
                                                                                        </p>
                                                                                    </div>
                                                                                </Title>
                                                                            ),
                                                                        )}
                                                                    </div>
                                                                    <Title className="col-span-1  px-0 py-0 text-[12px] text-black">
                                                                        <div className="flex flex-col w-full">
                                                                            <p className="bg-white p-2 h-[50px] flex items-center justify-center">
                                                                                {us?.results?.reduce(
                                                                                    (
                                                                                        a,
                                                                                        b,
                                                                                    ) =>
                                                                                        a +
                                                                                        b.total_score,
                                                                                    0,
                                                                                )}
                                                                            </p>
                                                                        </div>
                                                                    </Title>
                                                                    <Title className="col-span-1  px-0 py-0 text-[12px] text-black">
                                                                        <div className="flex flex-col w-full">
                                                                            <p className="bg-white p-2 h-[50px] flex items-center justify-center">
                                                                                {(
                                                                                    us?.results?.reduce(
                                                                                        (
                                                                                            a,
                                                                                            b,
                                                                                        ) =>
                                                                                            a +
                                                                                            b.total_score,
                                                                                        0,
                                                                                    ) /
                                                                                    us
                                                                                        ?.results
                                                                                        ?.length
                                                                                )?.toFixed(
                                                                                    2,
                                                                                ) ??
                                                                                    '--'}
                                                                            </p>
                                                                        </div>
                                                                    </Title>
                                                                    <Title className="col-span-1 px-0 py-0 text-[12px] text-black ">
                                                                        <div className="flex flex-col w-full">
                                                                            <p className="bg-white p-2 h-[50px] flex items-center justify-center">
                                                                                {scoreGradingData &&
                                                                                scoreGradingData?.length >
                                                                                    0
                                                                                    ? getScoreRemark(
                                                                                          scoreGradingData,
                                                                                          (
                                                                                              us?.results?.reduce(
                                                                                                  (
                                                                                                      a,
                                                                                                      b,
                                                                                                  ) =>
                                                                                                      a +
                                                                                                      b.total_score,
                                                                                                  0,
                                                                                              ) /
                                                                                              us
                                                                                                  ?.results
                                                                                                  ?.length
                                                                                          )?.toFixed(
                                                                                              0,
                                                                                          ) ??
                                                                                              0,
                                                                                      )
                                                                                          ?.grade
                                                                                    : '--'}
                                                                            </p>
                                                                        </div>
                                                                    </Title>
                                                                </div>
                                                            )
                                                        },
                                                    )}
                                                </>
                                            )}

                                        {/* Comment */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="col-span-12 text-black w-full px-5">
                                                <div className="pt-8 pb-3 w-full">
                                                    <div className=" w-full flex justify-between">
                                                        {data?.teacher?.map(
                                                            (ts, i) => {
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="flex flex-col items-center"
                                                                    >
                                                                        {ts.signature ? (
                                                                            <img
                                                                                src={
                                                                                    ts.signature
                                                                                }
                                                                                alt=""
                                                                                className="h-[70px] w-[100px] object-fit mix-blend-multiply "
                                                                            />
                                                                        ) : (
                                                                            <div className="w-[100px] h-[70px]" />
                                                                        )}
                                                                        <p className="border-t-[2px] mt-[5px] border-black text-[17px]">
                                                                            {toSentenceCase(
                                                                                ts.name,
                                                                            )}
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
                            )}
                        </div>
                    </div>
                </div>
            )}
        </Card>
    )
}

export default Elementary
