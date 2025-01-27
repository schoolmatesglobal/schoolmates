import { Card, Input, Skeleton } from '@/components/ui'
import { useAtom, useAtomValue } from 'jotai'
import BodyFooter from './components/BodyFooter'
import BodyHeader from './components/BodyHeader'
import ComputeHeader from './components/ComputeHeader'
import StudentRow from './components/StudentRow'
import { useCompute } from './util/hook'
import {
    computedSubjectsAtom,
    resultStatusAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
    teacherCommentAtom,
} from './util/store'
import { useEffect } from 'react'
import classNames from '@/utils/classNames'

/** Example purpose only */
const ResultCompute = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [resultStatus, setResultStatus] = useAtom(resultStatusAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)

    const selectedStudent = useAtomValue(selectedStudentAtom)
    // const teacherComment = useAtomValue(teacherCommentAtom)

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
            // isLoading: isLoadingStudents,
            // isError: isErrorStudents,
        },
        getSubjectByClass: {
            data: subjects,
            isFetching: isFetchingSubjects,
            // isLoading: isLoadingSubjects,
            // status: subjectsStatus,
            // isError: isErrorSubjects,
        },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
            // isError: isErrorGmt,
        },
    } = useCompute()

    const allFetchings = isFetchingSubjects || isFetchingMidtermResults

    console.log({
        // students,
        // subjects,
        // bs: Boolean(subjects),
        midtermResults,
        subjectsLoading,
        computedSubjects,
        allFetchings,
        resultStatus,
        // adjustResults: adjustResults(),
        // finalSubjects,
    })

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
    }, [selectedStudent, midtermResults?.results2, allFetchings])

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card
                header={{
                    content: <ComputeHeader />,
                    bordered: false,
                }}
            >
                <>
                    {tagValues?.period && (
                        <div className="border-t pt-5">
                            <div className="">
                                <StudentRow
                                    students={students}
                                    isFetching={isFetchingStudents}
                                />
                            </div>
                        </div>
                    )}
                </>
            </Card>

            {/* result body */}
            <Card
                header={{
                    content: tagValues?.period && (
                        <BodyHeader subjectsLoading={subjectsLoading} />
                    ),
                    bordered: false,
                }}
                footer={{
                    content: tagValues?.period && <BodyFooter />,
                    bordered: false,
                }}
            >
                <div className="min-h-[50vh] md:min-h-[70vh]">
                    {!tagValues?.period && (
                        <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                            <img
                                src="/img/others/result_teacher.png"
                                className="h-[300px] md:h-[400px] w-fit object-contain"
                            />
                        </div>
                    )}
                    {/* {tagValues?.period && subjects.length === 0 && (
                        <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                            <div className="flex flex-col items-center space-y-3">
                                <img
                                    src="/img/others/404.png"
                                    className="h-[150px] md:h-[250px] w-fit object-contain"
                                />
                                <p className="text-[25px] font-bold">No Data</p>
                            </div>
                        </div>
                    )} */}
                    {tagValues?.period && (
                        <div className="w-full flex flex-col min-h-[50vh] md:min-h-[70vh]">
                            {/* Evaluation report */}
                            <div className="">
                                <h5 className="mb-5">
                                    Evaluation Report:{' '}
                                    <span className="text-yellow-500">
                                        40(mks)
                                    </span>
                                </h5>
                                <div className="pb-5 border-b grid grid-cols-1 gap-y-5 sm:grid-cols-4 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 items-start">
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
                                                                    sb.score ===
                                                                    '',
                                                            },
                                                        )}
                                                        value={sb.score}
                                                        onChange={({
                                                            target: { value },
                                                        }) => {
                                                            if (
                                                                Number.isNaN(
                                                                    Number(
                                                                        value,
                                                                    ),
                                                                )
                                                            )
                                                                return
                                                            if (
                                                                Number(value) >
                                                                Number(40)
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
                                                            setComputedSubjects(
                                                                fd,
                                                            )
                                                        }}
                                                    />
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
                                    {Boolean(computedSubjects) === false &&
                                        Array.from(new Array(8))?.map(
                                            (_, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="flex flex-col space-y-3 col-span-2"
                                                    >
                                                        <Skeleton
                                                            animation={false}
                                                        />
                                                        <Skeleton
                                                            height={50}
                                                            animation={false}
                                                        />
                                                    </div>
                                                )
                                            },
                                        )}
                                </div>
                            </div>

                            {/* teacher's comment */}
                            <div className="pt-5">
                                <h5 className="mb-3">{`Teacher's Comment`} </h5>
                                {!subjectsLoading && (
                                    <Input
                                        textArea
                                        type="text"
                                        placeholder="Enter comment"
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
                        </div>
                    )}
                </div>
            </Card>
        </div>
    )
}

export default ResultCompute
