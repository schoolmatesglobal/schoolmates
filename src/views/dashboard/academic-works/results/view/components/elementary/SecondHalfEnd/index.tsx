import { Card, Checkbox, Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useThemeStore } from '@/store/themeStore'
// import { useResumption } from '@/views/dashboard/results/results-settings/resumption/util/useResumption'
import type { ApexOptions } from 'apexcharts'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useMemo, useRef, useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import { useReactToPrint } from 'react-to-print'
import {
    ComputedActivity,
    ensureEvenGrade,
    ensureEvenGrade2,
    ensureMonitoring,
    ensureMultipleOfSix,
    getScoreRemark,
    keyRating,
    mergedArrays2,
} from '../../../util/constant'
import {
    abacusAtom,
    assess1StatusAtom,
    assess2StatusAtom,
    assess3StatusAtom,
    assess4StatusAtom,
    assessment1Atom2,
    assessment2Atom2,
    assessment3Atom2,
    assessment4Atom2,
    assessmentAtom2,
    examAtom,
    examStatusAtom,
    extraActivitiesAtom,
    hosCommentAtom,
    midtermStatusAtom,
    resultStatusAtom,
    resultStatusAtom2,
    schoolOpenedAtom,
    scoreSettingsAtom,
    selectedStudentAtom,
    subjectsLoadingAtom2,
    tagValuesAtom,
    teacherCommentAtom2,
    timesAbsentAtom,
    timesPresentAtom,
} from '../../../util/store'
import { useView } from '../../../util/useView'
import Block from '../../ResultBlock'
import Heading from '../../ResultHeading'
import Title from '../../ResultTitle'
import SchoolHeader from '../../SchoolHeader'
// import SecondHalfHeader from './SecondHalfHeader'
import { useResumption } from '@/views/dashboard/school/academic-setup/academic-dates/util/useResumption'
import html2canvas from 'html2canvas-pro'
import _ from 'lodash'
import SecondHalfEndHeader from './SecondHalfEndHeader'

const SecondHalf = () => {
    const setSideNavCollapse = useThemeStore(
        (state) => state.setSideNavCollapse,
    )
    const setResultStatus = useSetAtom(resultStatusAtom)
    const setResultStatus2 = useSetAtom(resultStatusAtom2)
    const [midtermStatus, setMidtermStatus] = useAtom(midtermStatusAtom)
    const [examStatus, setExamStatus] = useAtom(examStatusAtom)
    const [assess1Status, setAssess1Status] = useAtom(assess1StatusAtom)
    const [assess2Status, setAssess2Status] = useAtom(assess2StatusAtom)
    const [assess3Status, setAssess3Status] = useAtom(assess3StatusAtom)
    const [assess4Status, setAssess4Status] = useAtom(assess4StatusAtom)

    const [fakeLoading, setFakeLoading] = useState(false)
    const [loading, setLoading] = useState(false)

    // Auto-collapse sidebar when component mounts for better view space
    useEffect(() => {
        setSideNavCollapse(true)
    }, [setSideNavCollapse])

    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
    // const resultStatus = useAtomValue(resultStatusAtom)
    // const resultStatus2 = useAtomValue(resultStatusAtom2)
    const scoreSettings = useAtomValue(scoreSettingsAtom)

    const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
    const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
    const setAbacus = useSetAtom(abacusAtom)
    const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
    const [hosComment, setHosComment] = useAtom(hosCommentAtom)
    const timesAbsent = useAtomValue(timesAbsentAtom)

    const [exam, setExam] = useAtom(examAtom)
    const [midterm, setMidterm] = useAtom(assessmentAtom2)
    const [assessment1, setAssessment1] = useAtom(assessment1Atom2)
    const [assessment2, setAssessment2] = useAtom(assessment2Atom2)
    const [assessment3, setAssessment3] = useAtom(assessment3Atom2)
    const [assessment4, setAssessment4] = useAtom(assessment4Atom2)

    const selectedStudent = useAtomValue(selectedStudentAtom)
    const tagValues = useAtomValue(tagValuesAtom)

    const { isStudent, user } = useDesignation()

    const {
        getResumption: {
            data: resumptionData,
            isFetching: isFetchingResumption,
        },
    } = useResumption()

    function removeLastUsingMap<T>(arr: T[]): T[] {
        return arr
            ?.map((item, index) => {
                if (index === arr.length - 1) return undefined // skip last item
                return item
            })
            .filter((item): item is T => item !== undefined) // remove undefineds
    }

    // const { user } = useSessionUser()

    const {
        getDynamicEndTermResult: {
            data: dynamicEndTermResults,
            isFetching: isFetchingDynamicEndTermResults,
            refetch: refetchEndOfTermResult,
        },
        getScoreGrading: {
            data: scoreGradingData,
            isFetching: isFetchingScoreGrading,
        },
        getGradePoint: {
            data: gradePointData,
            isFetching: isFetchingGradePoint,
        },
        getSheetSettings: {
            data: sheetSettingsData,
            isFetching: isFetchingSheetSettings,
        },
        getCummulativeScores: {
            data: cummulativeScores,
            isFetching: isFetchingCummulativeScores,
            refetch: refetchCummulativeScores,
        },
        getYearlyClassAverage: {
            data: yearlyClassAverage,
            isFetching: isFetchingYearlyClassAverage,
            refetch: refetchYearlyClassAverage,
        },
        releaseResult,
        withholdResult,
    } = useView()

    const cummScores = _?.sortBy(cummulativeScores, 'subject') ?? []

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const endOfTermResults = dynamicEndTermResults?.results as any
    const mdR = endOfTermResults?.midterm
    const fdR = endOfTermResults?.first_assesment
    const sdR = endOfTermResults?.second_assesment
    const tdR = endOfTermResults?.third_assesment
    const ftdR = endOfTermResults?.fourth_assesment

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
    const hasChatReport =
        Array.isArray(sheetSettingsData) &&
        sheetSettingsData.some(
            (s) => s.name === 'Chart Report' && s.value === '1',
        )
    const hasGradePoint =
        Array.isArray(sheetSettingsData) &&
        sheetSettingsData.some(
            (s) => s.name === 'Grade Point' && s.value === '1',
        )

    // const merged = mergedArrays('second', subjects, assessment1, exam) ?? []

    const is40 = scoreSettings?.is_default === 1
    const is2020 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 3
    const is201010 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 4
    const is10101010 =
        scoreSettings?.is_default === 0 && scoreSettings?.segments?.length === 5

    const allSubjects = _?.sortBy(dynamicEndTermResults?.subjects, 'subject')
    const merged2 = useMemo(() => {
        return (
            mergedArrays2(
                scoreSettings?.segments,
                allSubjects,
                exam,
                midterm,
            )?.filter((ma) => ma.total !== 0) ?? []
        )
    }, [allSubjects, assessment1, exam, scoreSettings?.segments])
    const merged3 = useMemo(() => {
        return (
            mergedArrays2(
                scoreSettings?.segments,
                allSubjects,
                exam,
                undefined,
                assessment1,
                assessment2,
            )?.filter((ma) => ma.total !== 0) ?? []
        )
    }, [allSubjects, assessment2, assessment3, exam, scoreSettings?.segments])

    const merged4 = useMemo(() => {
        return (
            mergedArrays2(
                scoreSettings?.segments,
                allSubjects,
                exam,
                undefined,
                assessment1,
                assessment2,
                assessment3,
            )?.filter((ma) => ma.total !== 0) ?? []
        )
    }, [
        allSubjects,
        assessment2,
        assessment3,
        assessment4,
        exam,
        scoreSettings?.segments,
    ])

    const merged5 = useMemo(() => {
        return (
            mergedArrays2(
                scoreSettings?.segments,
                allSubjects,
                exam,
                undefined,
                assessment1,
                assessment2,
                assessment3,
                assessment4,
            )?.filter((ma) => ma.total !== 0) ?? []
        )
    }, [
        allSubjects,
        assessment2,
        assessment3,
        assessment4,
        exam,
        scoreSettings?.segments,
    ])

    // const assessmentArray = []
    const assessmentArray = removeLastUsingMap(
        scoreSettings?.segments as number[],
    )

    // const newMerged = scoreSettings?.is_default === 1 ? merged2 : merged3

    const newMerged =
        scoreSettings?.is_default === 1
            ? merged2
            : scoreSettings?.is_default === 0 &&
                scoreSettings?.segments?.length === 3
              ? merged3
              : scoreSettings?.is_default === 0 &&
                  scoreSettings?.segments?.length === 4
                ? merged4
                : scoreSettings?.is_default === 0 &&
                    scoreSettings?.segments?.length === 5
                  ? merged5
                  : merged2
    const allStudents = dynamicEndTermResults?.students
    // scoreSettings?.is_default === 1 ? mdR?.students : fdR?.students

    const state = useMemo(() => {
        const series = [
            {
                name: `${' '}' Total Score'`, // Tooltip title
                data: cummScores?.map((rs) => {
                    return rs['Average Score']?.toFixed(0)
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
                    categories: cummScores?.map((rs) => {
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
    }, [cummScores])

    const contentRef = useRef<HTMLDivElement>(null) // Reference for the content to print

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
    })

    // const handlePrintPDF = handlePrint

    const placeholder =
        newSelectedStudent?.gender?.toLowerCase() === 'male'
            ? '/img/avatars/placeholder.png'
            : '/img/avatars/femalePlaceholder.png'

    const allFetchings =
        isFetchingResumption ||
        // isFetchingSubjects ||
        // isFetchingMdR ||
        // isFetchingFdR ||
        // isFetchingSdR ||
        // isFetchingTdR ||
        // isFetchingEndOfTermResults ||
        isFetchingDynamicEndTermResults ||
        isFetchingScoreGrading ||
        isFetchingGradePoint ||
        isFetchingSheetSettings ||
        isFetchingCummulativeScores ||
        isFetchingYearlyClassAverage ||
        releaseResult.isPending ||
        withholdResult.isPending ||
        fakeLoading

    // const totalMarks = useMemo(() => {
    //     return (
    //         newMerged?.reduce((acc, item) => acc + Number(item.total), 0) ?? 0
    //     )
    // }, [newMerged])

    // const subjectsLength = exam?.length ?? 0

    // const studentAvg = (totalMarks / subjectsLength)?.toFixed(2)

    // const sorted = data.sort((a, b) => {
    //     // Sort by value descending (1 before 0)
    //     if (b.value !== a.value) {
    //         return b.value - a.value
    //     }
    //     // If values are equal, sort alphabetically by name
    //     return a.name.localeCompare(b.name)
    // })

    function sortItemsByValueAndName(
        items: ComputedActivity[],
    ): ComputedActivity[] {
        return [...items].sort((a, b) => {
            if (b.value !== a.value) {
                return (
                    parseInt(b?.value as string) - parseInt(a?.value as string)
                )
            }
            // If values are equal, sort alphabetically by name
            const a1 = a?.name || ''
            const b1 = b?.name || ''
            return a1.localeCompare(b1)
        })
    }

    const newActivities = useMemo(() => {
        return ensureMultipleOfSix(extraActivities)
    }, [extraActivities])

    const newScoreGrades = useMemo(() => {
        return ensureEvenGrade(scoreGradingData)
    }, [scoreGradingData])
    const newGradePoint = useMemo(() => {
        return ensureEvenGrade2(gradePointData)
    }, [gradePointData])

    const newPsychDev = useMemo(() => {
        return ensureMonitoring(endOfTermResults?.psychomotor_performance)
    }, [endOfTermResults?.psychomotor_performance])

    // const newPsychSkill = useMemo(() => {
    //     return ensureMonitoring(endOfTermResults?.psychomotor_skills)
    // }, [endOfTermResults?.psychomotor_skills])

    const newPupilReport = useMemo(() => {
        return ensureMonitoring(endOfTermResults?.pupil_report)
    }, [endOfTermResults?.pupil_report])

    // Equalize row counts across monitoring tables by padding with hidden placeholders
    const monitoringMaxLen = useMemo(() => {
        return Math.max(
            newPsychDev?.length || 0,
            newPupilReport?.length || 0,
            (keyRating?.length as number) || 0,
        )
    }, [newPsychDev, newPupilReport, keyRating])

    const psychDevPadded = useMemo(() => {
        const base = Array.isArray(newPsychDev) ? [...newPsychDev] : []
        if (base.length < monitoringMaxLen) {
            const pads = Array.from({ length: monitoringMaxLen - base.length }, () => ({
                name: 'extra',
                score: '',
            }))
            return [...base, ...pads]
        }
        return base
    }, [newPsychDev, monitoringMaxLen])

    const pupilReportPadded = useMemo(() => {
        const base = Array.isArray(newPupilReport) ? [...newPupilReport] : []
        if (base.length < monitoringMaxLen) {
            const pads = Array.from({ length: monitoringMaxLen - base.length }, () => ({
                name: 'extra',
                score: '',
            }))
            return [...base, ...pads]
        }
        return base
    }, [newPupilReport, monitoringMaxLen])

    const keyRatingPadded = useMemo(() => {
        const base = Array.isArray(keyRating) ? [...keyRating] : []
        if (base.length < monitoringMaxLen) {
            const pads = Array.from({ length: monitoringMaxLen - base.length }, (_, i) => ({
                id: `extra-${i}`,
                name: 'extra',
                value: '',
            }))
            return [...base, ...pads]
        }
        return base
    }, [keyRating, monitoringMaxLen])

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

        setMidterm(mdR?.results2)
        setAssessment1(fdR?.results2)
        setAssessment2(sdR?.results2)
        setAssessment3(tdR?.results2)
        setAssessment4(ftdR?.results2)

        setTeacherComment(endOfTermResults?.teacher_comment)
        setResultStatus(mdR?.results?.status)
        setResultStatus2(endOfTermResults?.status)

        setMidtermStatus(mdR?.status)
        setAssess1Status(fdR?.status)
        setAssess2Status(sdR?.status)
        setAssess3Status(tdR?.status)
        setAssess4Status(ftdR?.status)
        setExamStatus(endOfTermResults?.status)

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
        mdR?.results?.results2,
        allFetchings,
    ])

    const hideActivities = useMemo(() => {
        return newActivities?.every((na) => na.value === '0')
    }, [newActivities])
    // const hideResult =
    //     isStudent &&
    //     (exam?.length === 0 ||
    //         resultStatus !== 'released' ||
    //         resultStatus2 !== 'released')

    // Function to determine if result should be hidden based on score settings and assessment statuses
    const hideResult2 = useMemo(() => {
        // Always check if exam is released
        if (scoreSettings?.is_default === 1 && examStatus !== 'released') {
            return true
        }

        // Handle custom scoring systems (is_default === 0)
        if (scoreSettings?.is_default === 0) {
            const segmentCount = scoreSettings?.segments?.length

            switch (segmentCount) {
                case 3:
                    return (
                        assess1Status !== 'released' ||
                        assess2Status !== 'released'
                    )
                case 4:
                    return (
                        assess1Status !== 'released' ||
                        assess2Status !== 'released' ||
                        assess3Status !== 'released'
                    )
                case 5:
                    return (
                        assess1Status !== 'released' ||
                        assess2Status !== 'released' ||
                        assess3Status !== 'released' ||
                        assess4Status !== 'released'
                    )
                default:
                    // Fallback to default behavior
                    return midtermStatus !== 'released'
            }
        }

        // Fallback to default behavior
        return false
    }, [
        examStatus,
        scoreSettings,
        midtermStatus,
        assess1Status,
        assess2Status,
        assess3Status,
        assess4Status,
    ])

    const endOfYearTotal = useMemo(() => {
        return (
            cummScores?.reduce(
                (acc, item) => acc + Number(item['Total Score']),
                0,
            ) ?? 0
        )
    }, [cummScores])
    // const search = window.location.search
    // const params = new URLSearchParams(search)
    // const redirectUrl = params.get(REDIRECT_URL_KEY)

    useEffect(() => {
        refetchEndOfTermResult()
        refetchCummulativeScores()
        refetchYearlyClassAverage()
        // refetchMdr()
        setFakeLoading(true)
        setTimeout(() => {
            setFakeLoading(false)
        }, 1000)
    }, [])

    console.log({
        // scoreType,
        // sheetSettingsData,
        exam,
        dynamicEndTermResults,
        // endOfTermResults2,
        endOfTermResults,
        // subjects,
        allSubjects,
        // endOfTermResults,
        // assessment1,
        // midtermResults,
        // is40,
        // redirectUrl,
        // search,
        // params,
        // allStudents,
        // extraActivities,
        // merged,
        merged2,
        // merged3,
        // newMerged,
        scoreSettings,
        // assessmentArray,
        // bm: Boolean(merged),
        // extraActivities,
        // newActivities,
        // hideActivities,
        scoreGradingData,
        newScoreGrades,
        // newPsychDev,
        // newPsychSkill,
        // newPupilReport,
        // resultStatus2,
        // hideResult,
        // firstAssessmentResults,
        // secondAssessmentResults,
        mdR,
        fdR,
        // fdR2,
        sdR,
        tdR,
        ftdR,
        cummulativeScores,
        cummScores,
        yearlyClassAverage,
        hideResult2,
        // is20,
        // is40,
        // is2020,
        // is201010,
        // merged4,
        // merged3,
        // merged2,
        // newGradePoint,
        examStatus,
        midtermStatus,
        assess1Status,
        assess2Status,
        assess3Status,
        assess4Status,
        isStudent,
    })

    return (
        <Card
            header={{
                content: (
                    <SecondHalfEndHeader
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
                <div className="relative w-full ">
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
                                    resultDiv.scrollLeft = resultDiv.scrollWidth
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
                        className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar -"
                    >
                        {isStudent && hideResult2 && !allFetchings ? (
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
                                        isLoading={subjectsLoading}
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
                                                value={
                                                    allStudents?.length || '---'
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
                                                value={
                                                    endOfTermResults?.total_subjects
                                                        ? endOfTermResults?.total_subjects
                                                        : '---'
                                                }
                                                // value={subjectsLength}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TOTAL MARKS OBTAINABLE"
                                                value={
                                                    endOfTermResults?.total_subjects
                                                        ? 100 *
                                                          endOfTermResults?.total_subjects
                                                        : '---'
                                                }
                                                // value={100 * subjectsLength}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="TOTAL MARKS OBTAINED"
                                                value={
                                                    // endOfTermResults?.total_score
                                                    endOfTermResults?.total_score
                                                        ? endOfTermResults?.total_score
                                                        : '---'
                                                }
                                                // value={totalMarks}
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="STUDENT'S AVERAGE"
                                                value={
                                                    endOfTermResults?.student_average
                                                        ? endOfTermResults?.student_average
                                                        : '---'
                                                }
                                                // value={
                                                //     studentAvg
                                                //         ? studentAvg
                                                //         : '---'
                                                // }
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            <Block
                                                title="CLASS AVERAGE"
                                                value={
                                                    endOfTermResults?.class_average
                                                        ? endOfTermResults?.class_average
                                                        : '---'
                                                }
                                                // value="Passed"
                                                className="col-span-2"
                                                titleWrap={false}
                                            />
                                            {hasGradePoint ? (
                                                <Block
                                                    title="GRADE POINT"
                                                    value={
                                                        endOfTermResults?.gpa
                                                            ? endOfTermResults?.gpa
                                                            : '---'
                                                    }
                                                    className="col-span-2"
                                                    titleWrap={false}
                                                />
                                            ) : (
                                                <Block
                                                    title="GRADE"
                                                    value={
                                                        endOfTermResults?.student_average
                                                            ? getScoreRemark(
                                                                  scoreGradingData,
                                                                  endOfTermResults?.student_average,
                                                              )?.grade
                                                            : '---'
                                                    }
                                                    className="col-span-2"
                                                    titleWrap={false}
                                                />
                                            )}

                                            {/* <Block
                                                title="POSITION"
                                                value={
                                                    endOfTermResults?.position
                                                        ? endOfTermResults?.position
                                                        : '---'
                                                }
                                                // value="13th"
                                                className="col-span-1"
                                                titleWrap={false}
                                            /> */}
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
                                                <p className=" text-[14px]/[16px] py-1">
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
                                                <p className=" text-[14px]/[16px] py-1">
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
                                            {is40 && (
                                                <div className="col-span-2 grid grid-cols-4">
                                                    {
                                                        <Title className="text-black  col-span-4 px-0 py-0">
                                                            <div className="flex flex-col w-full ">
                                                                <p className="bg-yellow-100/50">
                                                                    CA
                                                                </p>
                                                                <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                                    40
                                                                </p>
                                                            </div>
                                                        </Title>
                                                    }
                                                </div>
                                            )}
                                            {/* CA */}
                                            {!is40 && (
                                                <div className="col-span-2  flex ">
                                                    {assessmentArray?.map(
                                                        (sc, i) => {
                                                            return (
                                                                <Title
                                                                    key={i}
                                                                    className="text-black   flex-[1] px-0 py-0"
                                                                >
                                                                    <div className="flex flex-col w-full ">
                                                                        <p className="bg-yellow-100/50">
                                                                            CA
                                                                        </p>
                                                                        {/* <hr className="text-black bg-black h-[2px]" /> */}
                                                                        <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                                            {sc}
                                                                        </p>
                                                                    </div>
                                                                </Title>
                                                            )
                                                        },
                                                    )}
                                                </div>
                                            )}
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
                                                    SUBJECT <br /> AVERAGE
                                                </p>
                                            </Title>
                                            {/* grade */}
                                            <Title className="text-black  col-span-1 px-0 py-0">
                                                <p className="bg-yellow-100/50 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                    GRADE
                                                </p>
                                            </Title>
                                            {/* Subject position */}
                                            {/* <Title className="text-black  col-span-1 px-0 py-0">
                                                <div className="flex flex-col w-full ">
                                                    <p className="bg-yellow-100/50">
                                                        SUBJECT
                                                    </p>
                                                    <p className="bg-yellow-100/50 border-t-[2px] border-black">
                                                        POSITION
                                                    </p>
                                                </div>
                                            </Title> */}
                                            {/* Remark */}
                                            <Title className="text-black  col-span-2 px-0 py-0">
                                                <p className="bg-yellow-100/50 text-[14px]/[15px] flex items-center w-full h-full justify-center">
                                                    REMARK
                                                </p>
                                            </Title>
                                        </div>
                                        {/* subjects row values*/}
                                        {!subjectsLoading &&
                                            is40 &&
                                            merged2?.map((rs) => {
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
                                                        <div className="col-span-2 flex">
                                                            <Title
                                                                text={
                                                                    rs.assessment1
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                        </div>
                                                        {/* exam value */}
                                                        <Title
                                                            text={rs.exam}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* total value */}
                                                        <Title
                                                            text={rs.total}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black"
                                                        />
                                                        {/* class average value */}
                                                        <Title
                                                            text={Number(
                                                                rs?.subject_average,
                                                            )?.toFixed(1)}
                                                            // text={rs.classAverage}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* subject position value */}
                                                        {/* <Title
                                                            text={
                                                                rs.subject_position
                                                            }
                                                            // text={rs.subjectPosition}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        /> */}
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
                                                            className="col-span-2 text-black "
                                                        />
                                                    </div>
                                                )
                                            })}
                                        {!subjectsLoading &&
                                            is2020 &&
                                            //eslint-disable-next-line
                                            merged3?.map((rs: any) => {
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
                                                        <div className="col-span-2 flex">
                                                            <Title
                                                                text={
                                                                    rs?.assessment1
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment2
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                        </div>
                                                        {/* exam value */}
                                                        <Title
                                                            text={rs.exam}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* total value */}
                                                        <Title
                                                            text={rs.total}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* class average value */}
                                                        <Title
                                                            text={Number(
                                                                rs?.subject_average,
                                                            )?.toFixed(1)}
                                                            // text={rs.classAverage}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* subject position value */}
                                                        <Title
                                                            text={
                                                                rs.subject_position
                                                            }
                                                            // text={rs.subjectPosition}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                    </div>
                                                )
                                            })}
                                        {!subjectsLoading &&
                                            is201010 &&
                                            //eslint-disable-next-line
                                            merged4?.map((rs: any) => {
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
                                                        <div className="col-span-2 flex">
                                                            <Title
                                                                text={
                                                                    rs?.assessment1
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment2
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment3
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                        </div>
                                                        {/* exam value */}
                                                        <Title
                                                            text={rs.exam}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* total value */}
                                                        <Title
                                                            text={rs.total}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* class average value */}
                                                        <Title
                                                            text={Number(
                                                                rs?.subject_average,
                                                            )?.toFixed(1)}
                                                            // text={rs.classAverage}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* subject position value */}
                                                        <Title
                                                            text={
                                                                rs.subject_position
                                                            }
                                                            // text={rs.subjectPosition}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                    </div>
                                                )
                                            })}
                                        {!subjectsLoading &&
                                            is10101010 &&
                                            //eslint-disable-next-line
                                            merged5?.map((rs: any) => {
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
                                                        <div className="col-span-2 flex">
                                                            <Title
                                                                text={
                                                                    rs?.assessment1
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment2
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment3
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                            <Title
                                                                text={
                                                                    rs?.assessment4
                                                                }
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="flex-[1] text-black  text-[14px]/[15px] flex items-center w-full h-full justify-center"
                                                            />
                                                        </div>
                                                        {/* exam value */}
                                                        <Title
                                                            text={rs.exam}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* total value */}
                                                        <Title
                                                            text={rs.total}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* class average value */}
                                                        <Title
                                                            text={Number(
                                                                rs?.subject_average,
                                                            )?.toFixed(1)}
                                                            // text={rs.classAverage}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* subject position value */}
                                                        <Title
                                                            text={
                                                                rs.subject_position
                                                            }
                                                            // text={rs.subjectPosition}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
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
                                                            className="col-span-1 text-black "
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
                                                            {/* <Skeleton className="col-span-1 border border-black h-[30px] rounded-none" /> */}
                                                            {/* remark value */}
                                                            <Skeleton className="col-span-2 border border-black h-[30px] rounded-none" />
                                                        </div>
                                                    )
                                                },
                                            )}

                                        {!subjectsLoading &&
                                            newMerged?.length === 0 &&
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
                                                            {/* <Skeleton
                                                                className="col-span-1 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            /> */}
                                                            {/* remark value */}
                                                            <Skeleton
                                                                className="col-span-2 border border-black h-[30px] rounded-none"
                                                                animation={
                                                                    false
                                                                }
                                                            />
                                                        </div>
                                                    )
                                                },
                                            )}
                                    </>
                                    {/* Cummulative Report */}
                                    <>
                                        {/* Heading */}
                                        <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                            <Heading text="CUMMULATIVE REPORT" />
                                        </div>
                                        {/* subjects column titles */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* subjects */}
                                            <Title className="text-black bg-yellow-100/50 col-span-4">
                                                <div className="flex items-center justify-center w-full h-[150px]">
                                                    <div className="rotate-[0deg] w-full relative flex justify-center items-center">
                                                        <p className=" text-black absolute  w-full text-center flex items-center justify-center p-0  ">
                                                            SUBJECTS
                                                        </p>
                                                    </div>
                                                </div>
                                            </Title>
                                            <div className="col-span-8 grid grid-cols-12">
                                                {/* First Term */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                1ST TERM
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Second Term */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                2ND TERM
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Third Term */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                3RD TERM
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Total */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                TOTAL
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Average */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                AVERAGE
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Remark */}
                                                <Title className="text-black bg-yellow-100/50 col-span-3">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                REMARK
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Rank */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                RANK
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Class Average */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                CLASS AVERAGE
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Highest */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                HIGHEST
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                                {/* Lowest */}
                                                <Title className="text-black bg-yellow-100/50 col-span-1">
                                                    <div className="flex items-center justify-center w-full h-[150px]">
                                                        <div className="rotate-[-90deg] w-full relative flex justify-center items-center">
                                                            <p className=" text-black absolute text-[12px]/[14px]  w-full text-center flex items-center justify-center p-0  ">
                                                                LOWEST
                                                            </p>
                                                        </div>
                                                    </div>
                                                </Title>
                                            </div>
                                        </div>
                                        {/* subjects row 1 values */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* subjects name */}
                                            <Title
                                                text="Max Scores"
                                                titleWrap={false}
                                                className="col-span-4 px-2 text-yellow-100/50 bg-yellow-100/50 uppercase justify-start text-end"
                                            />
                                            <div className="col-span-8 grid grid-cols-12">
                                                {/* 1st term */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* 2nd term */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* 3rd term */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* total */}
                                                <Title
                                                    text={300}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* average */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* remark */}
                                                <Title
                                                    text="EXCELLENT"
                                                    titleWrap={false}
                                                    className="col-span-3 text-black bg-yellow-100/50"
                                                />
                                                {/* rank */}
                                                <Title
                                                    text={
                                                        <>
                                                            N<sup>TH</sup>
                                                        </>
                                                    }
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* class average */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* highest */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                                {/* lowest */}
                                                <Title
                                                    text={100}
                                                    titleWrap={false}
                                                    className="col-span-1 text-black bg-yellow-100/50"
                                                />
                                            </div>
                                        </div>
                                        {/* subjects row 2 values */}
                                        {cummScores?.map((cm) => {
                                            return (
                                                <div
                                                    key={cm.id}
                                                    className="w-full grid grid-cols-12"
                                                >
                                                    {/* subjects name */}
                                                    <Title
                                                        text={cm?.subject}
                                                        titleWrap={false}
                                                        className="col-span-4 px-2 text-black bg-lime-200/20 uppercase justify-start text-end"
                                                    />
                                                    <div className="col-span-8 grid grid-cols-12">
                                                        {/* 1st term */}
                                                        <Title
                                                            text={cm[
                                                                'First Term'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* 2nd term */}
                                                        <Title
                                                            text={cm[
                                                                'Second Term'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* 3rd term */}
                                                        <Title
                                                            text={cm[
                                                                'Third Term'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* total */}
                                                        <Title
                                                            text={cm[
                                                                'Total Score'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* average */}
                                                        <Title
                                                            text={cm[
                                                                'Average Score'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* remark */}
                                                        <Title
                                                            text={
                                                                cm[
                                                                    'Average Score'
                                                                ]
                                                                    ? getScoreRemark(
                                                                          scoreGradingData,
                                                                          cm[
                                                                              'Average Score'
                                                                          ]?.toFixed(
                                                                              0,
                                                                          ),
                                                                      )?.remark
                                                                    : '---'
                                                            }
                                                            titleWrap={false}
                                                            className="col-span-3 text-black "
                                                        />
                                                        {/* rank */}
                                                        <Title
                                                            text={cm?.Rank}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* class average */}
                                                        <Title
                                                            text={cm[
                                                                'Class Average'
                                                            ]?.toFixed(0)}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* highest */}
                                                        <Title
                                                            text={cm.Highest}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                        {/* lowest */}
                                                        <Title
                                                            text={cm.Lowest}
                                                            titleWrap={false}
                                                            className="col-span-1 text-black "
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        })}
                                        {/* End of year details header */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* total score */}
                                            <Title
                                                text="End of year total score"
                                                titleWrap={false}
                                                className="col-span-3 bg-yellow-100/50 px-2 text-black  uppercase justify-start text-center"
                                            />
                                            {/* class average */}
                                            <Title
                                                text="End of year class average"
                                                titleWrap={false}
                                                className="col-span-3 bg-yellow-100/50 px-2 text-black uppercase justify-start text-end"
                                            />
                                            {/* pupil's average */}
                                            <Title
                                                text="End of year student's average"
                                                titleWrap={false}
                                                className="col-span-3 bg-yellow-100/50 px-2 text-black uppercase justify-start text-end"
                                            />
                                            {/* pupil's grade */}
                                            <Title
                                                text="End of year student's grade"
                                                titleWrap={false}
                                                className="col-span-3 bg-yellow-100/50 px-2 text-black uppercase justify-start text-end"
                                            />
                                        </div>
                                        {/* End of year details body */}
                                        <div className="w-full grid grid-cols-12">
                                            {/* total score */}
                                            <Title
                                                text={endOfYearTotal}
                                                titleWrap={false}
                                                className="col-span-3  px-2 text-black  uppercase justify-start text-center"
                                            />
                                            {/* class average */}
                                            <Title
                                                text={yearlyClassAverage?.[
                                                    'Class Average'
                                                ]?.toFixed(1)}
                                                titleWrap={false}
                                                className="col-span-3  px-2 text-black uppercase justify-start text-end"
                                            />
                                            {/* pupil's average */}
                                            <Title
                                                text={yearlyClassAverage?.[
                                                    'Student Average'
                                                ]?.toFixed(1)}
                                                titleWrap={false}
                                                className="col-span-3  px-2 text-black uppercase justify-start text-end"
                                            />
                                            {/* pupil's grade */}
                                            <Title
                                                text={
                                                    yearlyClassAverage?.[
                                                        'Student Average'
                                                    ]
                                                        ? getScoreRemark(
                                                              scoreGradingData,
                                                              yearlyClassAverage?.[
                                                                  'Student Average'
                                                              ],
                                                          )?.grade
                                                        : '---'
                                                }
                                                titleWrap={false}
                                                className="col-span-3  px-2 text-black uppercase justify-start text-end"
                                            />
                                        </div>

                                        {/* Academic rating */}
                                        <div className="w-full grid grid-cols-12">
                                            <div
                                                className={classNames(
                                                    'col-span-6 flex flex-col',
                                                    {
                                                        'col-span-12':
                                                            !hasGradePoint,
                                                    },
                                                )}
                                            >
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
                                                                        {
                                                                            rt.grade
                                                                        }
                                                                        :-{' '}
                                                                        {
                                                                            rt.score_from
                                                                        }{' '}
                                                                        -{' '}
                                                                        {
                                                                            rt.score_to
                                                                        }
                                                                        <br /> (
                                                                        {
                                                                            rt.remark
                                                                        }
                                                                        )
                                                                    </p>
                                                                </Title>
                                                            )
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                            {hasGradePoint && (
                                                <div className="col-span-6 flex flex-col">
                                                    <Title
                                                        text="Grade Point (GP) - Rating"
                                                        titleWrap={false}
                                                        className="col-span-6 px-2 text-black bg-lime-200 uppercase"
                                                    />
                                                    <div className="border border-black h-full">
                                                        {/* titles */}
                                                        <div className="grid grid-cols-3 ">
                                                            <Title
                                                                text="Mark Range"
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 px-2 text-black  uppercase border-0"
                                                            />
                                                            <Title
                                                                text="Remark"
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 px-2 text-black  uppercase border-0"
                                                            />
                                                            <Title
                                                                text="Grade Point"
                                                                titleWrap={
                                                                    false
                                                                }
                                                                className="col-span-1 px-2 text-black  uppercase border-0"
                                                            />
                                                            {/* <Title
                                                            text="Key"
                                                            titleWrap={false}
                                                            className="col-span-1 px-2 text-black  uppercase border-0"
                                                        /> */}
                                                        </div>
                                                        {/* values */}
                                                        {newGradePoint?.map(
                                                            (gp, i) => {
                                                                return (
                                                                    <div
                                                                        key={i}
                                                                        className="grid grid-cols-3 "
                                                                    >
                                                                        <Title
                                                                            text={
                                                                                gp.key_range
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
                                                                            text={
                                                                                gp.grade_point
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
                                                                        {/* <Title
                                                                        text={
                                                                            '---'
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
                                                                    /> */}
                                                                    </div>
                                                                )
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                    {/* Pupil's monitoring */}
                                    {hasMonitoringData && (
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
                                                        {psychDevPadded?.map(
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
                                                                    KEY TO
                                                                    RATING ON{' '}
                                                                    <br />{' '}
                                                                    OBSERVABLE
                                                                    BEHAVIOUR
                                                                </p>
                                                            </Title>
                                                        </div>
                                                        {/* Details */}
                                                        {keyRatingPadded?.map(
                                                            (kr, i) => {
                                                                return (
                                                                    <div
                                                                        key={i}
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
                                                            },
                                                        )}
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
                                                        {pupilReportPadded?.map(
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
                                    )}
                                    {/* Abacus */}
                                    {hasAbacus && (
                                        <>
                                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
                                                <Heading text="ABACUS" />
                                            </div>
                                            <div className="w-full grid grid-cols-12">
                                                {[
                                                    'NEED IMPROVEMENT',
                                                    'FAIR',
                                                    'GOOD',
                                                    'EXCELLENT',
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
                                                                    />
                                                                </div>
                                                            </div>
                                                        </Title>
                                                    )
                                                })}
                                            </div>
                                        </>
                                    )}
                                    {/* Extra Curricular Activities */}
                                    {hasExtraActivities && !hideActivities && (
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
                                                    })}
                                                </div>
                                            </div>
                                        </>
                                    )}
                                    {/* Chart Report */}
                                    {hasChatReport && (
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
                                                        //eslint-disable-next-line
                                                        state.series as any
                                                    }
                                                    // series={
                                                    //     state.series as ApexAxisChartSeries
                                                    // }
                                                    type="bar"
                                                    height={450}
                                                    width={1250}
                                                    className="w-full h-full"
                                                />
                                            </div>
                                        </>
                                    )}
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

export default SecondHalf
