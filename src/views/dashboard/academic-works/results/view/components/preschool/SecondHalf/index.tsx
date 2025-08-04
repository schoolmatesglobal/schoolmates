import { Card, Checkbox, Skeleton } from '@/components/ui'
import { calculateAgeWithMonths, toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
// import { useResumption } from '@/views/dashboard/results/results-settings/resumption/util/useResumption'
import classNames from 'classnames'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useMemo, useRef, useState } from 'react'
import { FaCheck } from 'react-icons/fa6'
import { useReactToPrint } from 'react-to-print'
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

    const selectedStudent = isStudent ? user : useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(
        subjectsLoadingPreAtom,
    )
    const [loading, setLoading] = useState(false)

    const newSelectedStudent = isStudent ? user : selectedStudent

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
        const half = (tagValues?.period?.label || 'Half').replace(/\s+/g, '-')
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

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: generateFilename(),
        onBeforePrint: () => {
            setLoading(true)
            return Promise.resolve()
        },
        onAfterPrint: () => {
            setLoading(false)
        },
        onPrintError: () => {
            setLoading(false)
        },
        pageStyle: `
            @page {
                size: A4;
                margin: 10mm;
            }
            @media print {
                body {
                    font-size: 12px;
                    line-height: 1.4;
                    color: black !important;
                    background: white !important;
                }
                .grid {
                    display: grid !important;
                }
                .grid-cols-12 {
                    grid-template-columns: repeat(12, minmax(0, 1fr)) !important;
                }
                .col-span-1 { grid-column: span 1 / span 1 !important; }
                .col-span-2 { grid-column: span 2 / span 2 !important; }
                .col-span-3 { grid-column: span 3 / span 3 !important; }
                .col-span-4 { grid-column: span 4 / span 4 !important; }
                .col-span-5 { grid-column: span 5 / span 5 !important; }
                .col-span-6 { grid-column: span 6 / span 6 !important; }
                .col-span-7 { grid-column: span 7 / span 7 !important; }
                .col-span-8 { grid-column: span 8 / span 8 !important; }
                .col-span-9 { grid-column: span 9 / span 9 !important; }
                .col-span-10 { grid-column: span 10 / span 10 !important; }
                .col-span-11 { grid-column: span 11 / span 11 !important; }
                .col-span-12 { grid-column: span 12 / span 12 !important; }
                .flex { display: flex !important; }
                .border { border: 1px solid black !important; }
                .border-t { border-top: 1px solid black !important; }
                .border-b { border-bottom: 1px solid black !important; }
                .border-l { border-left: 1px solid black !important; }
                .border-r { border-right: 1px solid black !important; }
                .bg-gray-100 { background-color: #f3f4f6 !important; }
                .bg-gray-200 { background-color: #e5e7eb !important; }
                .text-center { text-align: center !important; }
                .text-left { text-align: left !important; }
                .text-right { text-align: right !important; }
                .font-bold { font-weight: bold !important; }
                .font-semibold { font-weight: 600 !important; }
                .text-xs { font-size: 0.75rem !important; }
                .text-sm { font-size: 0.875rem !important; }
                .text-base { font-size: 1rem !important; }
                .text-lg { font-size: 1.125rem !important; }
                .text-xl { font-size: 1.25rem !important; }
                .p-1 { padding: 0.25rem !important; }
                .p-2 { padding: 0.5rem !important; }
                .p-3 { padding: 0.75rem !important; }
                .p-4 { padding: 1rem !important; }
                .px-1 { padding-left: 0.25rem; padding-right: 0.25rem !important; }
                .px-2 { padding-left: 0.5rem; padding-right: 0.5rem !important; }
                .py-1 { padding-top: 0.25rem; padding-bottom: 0.25rem !important; }
                .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem !important; }
                .h-4 { height: 1rem !important; }
                .h-6 { height: 1.5rem !important; }
                .h-8 { height: 2rem !important; }
                .w-full { width: 100% !important; }
                .min-h-screen { min-height: auto !important; }
                .rotate-90 { transform: rotate(90deg) !important; }
                .rotate-180 { transform: rotate(180deg) !important; }
                .rotate-270 { transform: rotate(270deg) !important; }
                .no-print { display: none !important; }
            }
        `,
    })

    const handlePrintPDF = handlePrint

    const [evaR, setEvaluationReport] = useAtom(evaluationReportAtom2)
    const [cogD, setCognitiveDevelopment] = useAtom(cognitiveDevelopmentAtom2)

    function sortItemsByValueAndName(
        items: ComputedActivity[],
    ): ComputedActivity[] {
        return [...items].sort((a: ComputedActivity, b: ComputedActivity) => {
            const aValue = a?.value as string | undefined
            const bValue = b?.value as string | undefined

            if (!aValue || !bValue) return 0
            if (bValue !== aValue) {
                return parseInt(bValue) - parseInt(aValue) // Sort "1" before "0"
            }
            return 0
        })
    }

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
