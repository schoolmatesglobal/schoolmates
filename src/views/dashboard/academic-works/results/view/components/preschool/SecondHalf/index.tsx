import { Card, Checkbox, Skeleton } from '@/components/ui'
import { calculateAgeWithMonths, toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
// import { useResumption } from '@/views/dashboard/results/results-settings/resumption/util/useResumption'
import classNames from 'classnames'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FaCheck } from 'react-icons/fa6'
import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'
import {
    ComputedActivity,
    ensureMultipleOfSix,
    preSubjectScores,
} from '../../../util/constant'
import {
    cognitiveDevelopmentAtom2,
    evaluationReportAtom2,
    selectedStudentAtom,
    subjectsLoadingPreAtom,
    tagValuesAtom,
} from '../../../util/store'
import { useView } from '../../../util/useView'
import Block from '../../ResultBlock'
import Heading from '../../ResultHeading'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'
import SecondHalfHeader from './SecondHalfHeader'
import { useResumption } from '@/views/dashboard/school/academic-setup/academic-dates/util/useResumption'

const SecondHalf = () => {
    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudent,
        },
        getPreschoolCompiledResults: {
            data: compiledResults,
            isFetching: isFetchingCompiledResults,
        },
    } = useView()

    const {
        getResumption: {
            data: resumptionData,
            isFetching: isFetchingResumption,
        },
    } = useResumption()

    const { isStudent, user } = useDesignation()

    const contentRef = useRef<HTMLDivElement>(null)

    const [loading, setLoading] = useState(false)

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

    const tagValues = useAtomValue(tagValuesAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(
        subjectsLoadingPreAtom,
    )

    const [evaR, setEvaluationReport] = useAtom(evaluationReportAtom2)
    const [cogD, setCognitiveDevelopment] = useAtom(cognitiveDevelopmentAtom2)

    const selectedStudent = isStudent ? user : useAtomValue(selectedStudentAtom)

    function sortItemsByValueAndName(
        items: ComputedActivity[],
    ): ComputedActivity[] {
        return [...items].sort((a, b) => {
            // const a1 = a?.name as string
            // const b1 = b?.name as string
            if (b.value !== a.value) {
                return (
                    parseInt(b?.value as string) - parseInt(a?.value as string)
                ) // Sort "1" before "0"
            }
            // return a1.localeCompare(b1) // Sort alphabetically
        })
    }

    const newSelectedStudent = isStudent ? user : selectedStudent
    const placeholder =
        newSelectedStudent?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const newActivities = useMemo(() => {
        return ensureMultipleOfSix(compiledResults?.extra_curricular_activities)
    }, [compiledResults?.extra_curricular_activities])

    const allFetching =
        isFetchingStudent || isFetchingCompiledResults || isFetchingResumption

    const notComputed = evaR?.length === 0 && cogD?.length === 0

    // const evaR = []
    // const evaR = compiledResults?.evaluation_report ?? []
    // const cogD = compiledResults?.cognitive_development ?? []

    useEffect(() => {
        if (allFetching) {
            setSubjectsLoading(true)
        } else {
            setSubjectsLoading(true)
            setTimeout(() => {
                setSubjectsLoading(false)
            }, 500)
        }
        setCognitiveDevelopment(compiledResults?.cognitive_development ?? [])
        setEvaluationReport(compiledResults?.evaluation_report ?? [])
    }, [allFetching, compiledResults])

    console.log({
        compiledResults,
        students,
        tagValues,
        selectedStudent,
        newActivities,
    })

    return (
        <Card
            header={{
                content: (
                    <SecondHalfHeader
                        subjectsLoading={subjectsLoading}
                        handlePrint={handlePrint}
                        handlePrintPDF={handlePrintPDF}
                        loading={loading}
                    />
                ),
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px]">
                <div className="relative w-full">
                    <div className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar">
                        {isStudent && notComputed && !subjectsLoading ? (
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
                                                className="col-span-4"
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
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="AGE"
                                                value={
                                                    selectedStudent?.dob
                                                        ? calculateAgeWithMonths(
                                                              selectedStudent?.dob,
                                                          )
                                                        : '---'
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="NO. IN CLASS"
                                                value={
                                                    students?.length
                                                        ? students?.length
                                                        : '---'
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                        </div>
                                        {/* Row 2 */}
                                        <div className="w-full grid grid-cols-12">
                                            <Block
                                                title="CLASS"
                                                value={
                                                    compiledResults?.class_name
                                                        ? compiledResults?.class_name
                                                        : '---'
                                                }
                                                className="col-span-4"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="SCHOOL SECTION"
                                                value={'Nursery'}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />

                                            <Block
                                                title="SESSION"
                                                value={
                                                    tagValues?.session?.label
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TERM"
                                                value={
                                                    tagValues?.term?.label?.split(
                                                        ' ',
                                                    )[0]
                                                }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="HALF"
                                                value={
                                                    tagValues?.period?.value?.split(
                                                        ' ',
                                                    )[0]
                                                }
                                                className="col-span-2"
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
                                                    compiledResults?.school_opened
                                                        ? compiledResults?.school_opened
                                                        : '---'
                                                }
                                                className="col-span-2"
                                            >
                                                <p className=" text-[14px]/[16px] py-1">
                                                    NUMBER OF TIMES <br />{' '}
                                                    SCHOOL OPENED
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    compiledResults?.times_present
                                                        ? compiledResults?.times_present
                                                        : '---'
                                                }
                                                className="col-span-2"
                                            >
                                                <p className=" text-[14px]/[16px] py-1">
                                                    NUMBER OF <br /> TIMES
                                                    PRESENT
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    compiledResults?.times_absent
                                                        ? compiledResults?.times_absent
                                                        : '---'
                                                }
                                                className="col-span-2"
                                            >
                                                <p className="text-[14px]/[16px] py-1">
                                                    NUMBER OF <br /> TIMES
                                                    ABSENT
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    resumptionData?.session_ends
                                                        ? resumptionData?.session_ends
                                                        : '---'
                                                }
                                                // value="January 10, 2022"
                                                className="col-span-3"
                                            >
                                                <p className=" text-[14px]/[16px] py-1">
                                                    CURRENT TERM <br /> ENDS
                                                </p>
                                            </Block>
                                            <Block
                                                value={
                                                    resumptionData?.session_resumes
                                                        ? resumptionData?.session_resumes
                                                        : '---'
                                                }
                                                className="col-span-3"
                                            >
                                                <p className=" text-[14px]/[16px] py-1">
                                                    NEXT TERM <br /> BEGINS
                                                </p>
                                            </Block>
                                            {/* <Block
                                                                                        value="---"
                                                                                        className="col-span-2"
                                                                                    >
                                                                                        <p className="text-black text-[14px]/[16px] py-1">
                                                                                            THIRD TERM <br /> BEGINS
                                                                                        </p>
                                                                                    </Block> */}
                                        </div>
                                    </>
                                    {/* Evaluation Report */}
                                    {!subjectsLoading && evaR?.length > 0 && (
                                        <>
                                            {/* heading */}
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading
                                                    text={`EVALUATION REPORT`}
                                                />
                                            </div>
                                            {/* subjects header */}
                                            {
                                                <div className="w-full grid grid-cols-12 h-[50px]">
                                                    {/* subjects */}
                                                    <Title className="text-black py-[10px] bg-yellow-100/50 col-span-5">
                                                        <p className="">
                                                            SUBJECTS{' '}
                                                        </p>
                                                    </Title>
                                                    <div className="col-span-7 grid grid-cols-4 ">
                                                        {preSubjectScores?.map(
                                                            (subject) => (
                                                                <Title
                                                                    key={
                                                                        subject?.id
                                                                    }
                                                                    className="text-black py-[10px] bg-yellow-100/50 col-span-1"
                                                                >
                                                                    <p className="uppercase">
                                                                        {
                                                                            subject?.name
                                                                        }
                                                                    </p>
                                                                </Title>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            }
                                            {/* subject values */}
                                            {Array.isArray(evaR) &&
                                                evaR?.length > 0 &&
                                                evaR?.map((sub, i) => {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="w-full"
                                                        >
                                                            {sub?.topic?.map(
                                                                (top, ind) => (
                                                                    <div
                                                                        key={
                                                                            ind
                                                                        }
                                                                        className="w-full grid grid-cols-12 min-h-[50px]"
                                                                    >
                                                                        <Title className="text-black py-[10px] bg-lime-200/20 uppercase justify-start col-span-5">
                                                                            <p className="line-clamp-3 text-start">
                                                                                {
                                                                                    top?.topic
                                                                                }{' '}
                                                                                -
                                                                                (
                                                                                {
                                                                                    sub?.subject
                                                                                }

                                                                                )
                                                                            </p>
                                                                        </Title>
                                                                        <div className="col-span-7 grid grid-cols-4">
                                                                            {preSubjectScores?.map(
                                                                                (
                                                                                    subject,
                                                                                ) => (
                                                                                    <Title
                                                                                        key={
                                                                                            subject?.id
                                                                                        }
                                                                                        className="text-black py-[10px]  col-span-1"
                                                                                    >
                                                                                        {subject?.name?.toLowerCase() ===
                                                                                            top?.score?.toLowerCase() && (
                                                                                            <FaCheck className="text-[24px] text-green-700" />
                                                                                        )}
                                                                                    </Title>
                                                                                ),
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    )
                                                })}
                                        </>
                                    )}
                                    {subjectsLoading && (
                                        <>
                                            {/* heading */}
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading
                                                    text={`EVALUATION REPORT`}
                                                />
                                            </div>
                                            {/* subjects header */}
                                            {
                                                <div className="w-full grid grid-cols-12 h-[50px]">
                                                    {/* subjects */}
                                                    <Title className="text-black py-[10px] bg-yellow-100/50 col-span-5">
                                                        <p className="">
                                                            SUBJECTS{' '}
                                                        </p>
                                                    </Title>
                                                    <div className="col-span-7 grid grid-cols-4 ">
                                                        {preSubjectScores?.map(
                                                            (subject) => (
                                                                <Title
                                                                    key={
                                                                        subject?.id
                                                                    }
                                                                    className="text-black py-[10px] bg-yellow-100/50 col-span-1"
                                                                >
                                                                    <p className="uppercase">
                                                                        {
                                                                            subject?.name
                                                                        }
                                                                    </p>
                                                                </Title>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            }

                                            {Array.from(new Array(3))?.map(
                                                (_, i) => (
                                                    <div
                                                        key={i}
                                                        className="w-full"
                                                    >
                                                        <div className="w-full grid grid-cols-12 min-h-[50px]">
                                                            <Skeleton
                                                                animation={
                                                                    subjectsLoading
                                                                }
                                                                className="col-span-5 border border-black h-[50px] rounded-none"
                                                            />
                                                            <div className="col-span-7 grid grid-cols-4">
                                                                {preSubjectScores?.map(
                                                                    (
                                                                        subject,
                                                                    ) => (
                                                                        <Skeleton
                                                                            key={
                                                                                subject?.id
                                                                            }
                                                                            animation={
                                                                                subjectsLoading
                                                                            }
                                                                            className="col-span-1 border border-black h-[50px] rounded-none"
                                                                        />
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ),
                                            )}
                                        </>
                                    )}
                                    {/* Cognitive Development */}
                                    {!subjectsLoading && cogD?.length > 0 && (
                                        <>
                                            {/* heading */}
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading
                                                    text={`COGNITIVE DEVELOPMENT`}
                                                />
                                            </div>
                                            {/* subjects header */}
                                            {
                                                <div className="w-full grid grid-cols-12 h-[50px]">
                                                    {/* subjects */}
                                                    <Title className="text-black py-[10px] bg-yellow-100/50 col-span-5">
                                                        <p className="">
                                                            SUBJECTS{' '}
                                                        </p>
                                                    </Title>
                                                    <div className="col-span-7 grid grid-cols-4 ">
                                                        {preSubjectScores?.map(
                                                            (subject) => (
                                                                <Title
                                                                    key={
                                                                        subject?.id
                                                                    }
                                                                    className="text-black py-[10px] bg-yellow-100/50 col-span-1"
                                                                >
                                                                    <p className="uppercase">
                                                                        {
                                                                            subject?.name
                                                                        }
                                                                    </p>
                                                                </Title>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            }
                                            {/* subject values */}
                                            {Array.isArray(cogD) &&
                                                cogD?.length > 0 &&
                                                cogD?.map((sub, i) => {
                                                    return (
                                                        <div
                                                            key={i}
                                                            className="w-full"
                                                        >
                                                            {sub?.topic?.map(
                                                                (top, ind) => (
                                                                    <div
                                                                        key={
                                                                            ind
                                                                        }
                                                                        className="w-full grid grid-cols-12 min-h-[50px]"
                                                                    >
                                                                        <Title className="text-black py-[10px] bg-lime-200/20 uppercase justify-start col-span-5">
                                                                            <p className="line-clamp-2">
                                                                                {
                                                                                    top?.topic
                                                                                }{' '}
                                                                                -
                                                                                (
                                                                                {
                                                                                    sub?.subject
                                                                                }

                                                                                )
                                                                            </p>
                                                                        </Title>
                                                                        <div className="col-span-7 grid grid-cols-4">
                                                                            {preSubjectScores?.map(
                                                                                (
                                                                                    subject,
                                                                                ) => (
                                                                                    <Title
                                                                                        key={
                                                                                            subject?.id
                                                                                        }
                                                                                        className="text-black py-[10px]  col-span-1"
                                                                                    >
                                                                                        {subject?.name?.toLowerCase() ===
                                                                                            top?.score?.toLowerCase() && (
                                                                                            <FaCheck className="text-[24px] text-green-700" />
                                                                                        )}
                                                                                    </Title>
                                                                                ),
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    )
                                                })}
                                        </>
                                    )}
                                    {subjectsLoading && (
                                        <>
                                            {/* heading */}
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading
                                                    text={`EVALUATION REPORT`}
                                                />
                                            </div>
                                            {/* subjects header */}
                                            {
                                                <div className="w-full grid grid-cols-12 h-[50px]">
                                                    {/* subjects */}
                                                    <Title className="text-black py-[10px] bg-yellow-100/50 col-span-5">
                                                        <p className="">
                                                            SUBJECTS{' '}
                                                        </p>
                                                    </Title>
                                                    <div className="col-span-7 grid grid-cols-4 ">
                                                        {preSubjectScores?.map(
                                                            (subject) => (
                                                                <Title
                                                                    key={
                                                                        subject?.id
                                                                    }
                                                                    className="text-black py-[10px] bg-yellow-100/50 col-span-1"
                                                                >
                                                                    <p className="uppercase">
                                                                        {
                                                                            subject?.name
                                                                        }
                                                                    </p>
                                                                </Title>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            }

                                            {Array.from(new Array(3))?.map(
                                                (_, i) => (
                                                    <div
                                                        key={i}
                                                        className="w-full"
                                                    >
                                                        <div className="w-full grid grid-cols-12 min-h-[50px]">
                                                            <Skeleton
                                                                animation={
                                                                    subjectsLoading
                                                                }
                                                                className="col-span-5 border border-black h-[50px] rounded-none"
                                                            />
                                                            <div className="col-span-7 grid grid-cols-4">
                                                                {preSubjectScores?.map(
                                                                    (
                                                                        subject,
                                                                    ) => (
                                                                        <Skeleton
                                                                            key={
                                                                                subject?.id
                                                                            }
                                                                            animation={
                                                                                subjectsLoading
                                                                            }
                                                                            className="col-span-1 border border-black h-[50px] rounded-none"
                                                                        />
                                                                    ),
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ),
                                            )}
                                        </>
                                    )}
                                    {/* Extra curricular ACtivities */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="EXTRA CURRICULAR ACTIVITIES" />
                                        </div>
                                        {/* Details */}
                                        <div className="w-full grid grid-cols-12">
                                            <div className="col-span-12 grid grid-cols-6">
                                                {sortItemsByValueAndName(
                                                    newActivities,
                                                )?.map((at, i) => {
                                                    return (
                                                        <Title
                                                            key={i}
                                                            titleWrap={true}
                                                            className="col-span-1 px-2 text-black uppercase"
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
                                                                    {at.name}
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
                                                })}
                                            </div>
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
                                                        {compiledResults?.teacher_comment
                                                            ? compiledResults?.teacher_comment
                                                            : 'No comment'}
                                                    </p>
                                                    <div className=" w-full flex justify-between">
                                                        {compiledResults?.teachers?.map(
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
                                    {/* HON Comment */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="HEAD OF NURSERY'S COMMENT" />
                                        </div>
                                        {/* Comment */}
                                        <div className="w-full grid grid-cols-12">
                                            <Title className="col-span-12 text-black w-full px-5">
                                                <div className="pt-8 pb-3 w-full">
                                                    <p className="flex text-[17px] mb-3 font-normal italic  w-full">
                                                        {compiledResults?.hos_comment
                                                            ? compiledResults?.hos_comment
                                                            : 'No comment'}
                                                    </p>
                                                    <div className=" w-full flex justify-between">
                                                        <div className="flex flex-col items-start">
                                                            {compiledResults?.hos_signature ? (
                                                                <img
                                                                    src={
                                                                        compiledResults?.hos_signature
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
                                                                    compiledResults?.hos_fullname
                                                                }
                                                            </p>
                                                        </div>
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

export default SecondHalf
