import { Avatar, Card } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useRef } from 'react'
import { useReactToPrint } from 'react-to-print'
import { useView } from '../../../util/hook'
import {
    computedSubjectsAtom,
    resultStatusAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    teacherCommentAtom,
} from '../../../util/store'
import FirstHalfHeader from './FirstHalfHeader'

const FirstHalf = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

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

    console.log({ user })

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
            <div className="min-h-[50vh] md:min-h-[70vh]">
                <div className="relative w-full ">
                    <div className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar -">
                        <div
                            ref={contentRef}
                            className="min-w-[1250px]  p-[10px]"
                        >
                            {/* School details */}
                            <div className="w-full border border-black grid grid-cols-9 py-5 px-5 bg-lime-200/10">
                                <div className="col-span-2 col-start-1 flex items-center">
                                    <img
                                        src={user?.school?.schlogo}
                                        alt="school_logo"
                                        className="h-[100px] w-fit object-contain mix-blend-multiply"
                                    />
                                </div>
                                <div className="flex flex-col col-span-5 items-center justify-center">
                                    <h4 className="text-green-700 uppercase">
                                        {user?.school?.schname}
                                    </h4>
                                    <div className="flex text-[13px] flex-col items-center gap-y-[0px] mt-[0px]">
                                        {user?.school?.schaddr && (
                                            <p className="text-black">
                                                <span className="font-bold">
                                                    Address:{' '}
                                                </span>{' '}
                                                {user?.school?.schaddr}
                                            </p>
                                        )}
                                        {user?.school?.schphone && (
                                            <p className="text-black">
                                                <span className="font-bold">
                                                    Tel:{' '}
                                                </span>{' '}
                                                {user?.school?.schphone}
                                            </p>
                                        )}
                                        {user?.school?.schemail && (
                                            <p className="text-black">
                                                <span className="font-bold">
                                                    Email:{' '}
                                                </span>{' '}
                                                {user?.school?.schemail}
                                            </p>
                                        )}
                                        {user?.school?.schwebsite && (
                                            <p className="text-black">
                                                <span className="font-bold">
                                                    Website:{' '}
                                                </span>{' '}
                                                {user?.school?.schwebsite}
                                            </p>
                                        )}
                                    </div>
                                </div>
                                <div className="col-span-2 col-end-10 flex justify-end">
                                    <Avatar
                                        size={120}
                                        src={
                                            selectedStudent?.image ??
                                            placeholder
                                        }
                                    />
                                </div>
                            </div>

                            {/* Session details */}
                            <div className="w-full border border-black flex justify-center py-2 bg-lime-200/10">
                                <Heading text="2024/2025 ACADEMIC SESSION" />
                            </div>

                            {/* Row 1 */}
                            <div className="w-full grid grid-cols-12">
                                <Block
                                    title="STUDENT'S NAME"
                                    value="ODHOMOR, JAYDEN BENJAMIN"
                                    className="col-span-3"
                                />
                                <Block
                                    title="GENDER"
                                    value="Male"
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
                                    title="NUMBER IN CLASS:"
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
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    )
}

const Block = ({
    title,
    value,
    className,
    titleClassName,
    valueClassName,
}: {
    title: string
    value: string | number
    className?: string
    titleClassName?: string
    valueClassName?: string
}) => {
    const titleCount = title?.length
    return (
        <div
            className={classNames('w-full flex  flex-col bg-white', className)}
        >
            <Title text={title} className={titleClassName} />
            <Value text={value} className={valueClassName} />
        </div>
    )
}
const Title = ({ text, className }: { text: string; className?: string }) => {
    return (
        <p
            className={classNames(
                'font-bold text-[14px] whitespace-nowrap text-green-700 border-[0.5px] border-black  flex justify-center py-1 px-[5px]',
                className,
            )}
        >
            {text}
        </p>
    )
}
const Value = ({
    text,
    className,
}: {
    text: string | number
    className?: string
}) => {
    return (
        <p
            className={classNames(
                ' text-black border-[0.5px] text-[13px]   border-black  flex justify-center h-full py-1 px-[5px]',
                className,
            )}
        >
            {typeof text === 'string' ? toSentenceCase(text) : text}
        </p>
    )
}
const Heading = ({ text, className }: { text: string; className?: string }) => {
    return (
        <h5 className={classNames(' text-green-700 uppercase', className)}>
            {text}
        </h5>
    )
}

export default FirstHalf
