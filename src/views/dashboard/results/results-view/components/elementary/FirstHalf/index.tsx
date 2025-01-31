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
import { gradingPoints, ratings, results } from '../../../util/constant'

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
            <div className="min-h-[50vh] md:min-h-[70vh] pb-[30px]">
                <div className="relative w-full ">
                    <div className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar -">
                        <div
                            ref={contentRef}
                            className="min-w-[1250px]  p-[10px] "
                        >
                            {/* School details */}
                            <div className="w-full border border-black grid grid-cols-9 py-5 px-5 bg-lime-200/20">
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

                            {/* Academic Session */}
                            <>
                                <div className="w-full border border-black flex justify-center py-2 bg-lime-200/20">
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
                                <div className="grid grid-cols-12"></div>
                            </>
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
    hasTwoTitleRows,
    hasTwoValueRows,
    titleWrap,
    valueWrap,
    children,
}: {
    title?: string
    value: string | number
    className?: string
    titleClassName?: string
    valueClassName?: string
    hasTwoTitleRows?: boolean
    hasTwoValueRows?: boolean
    titleWrap?: boolean
    valueWrap?: boolean
    children?: React.ReactNode
}) => {
    // const titleCount = title?.length
    return (
        <div
            className={classNames('w-full flex  flex-col bg-white', className)}
        >
            <Title
                text={title}
                className={titleClassName}
                hasTwoTitleRows={hasTwoTitleRows}
                titleWrap={titleWrap}
            >
                {children}
            </Title>
            <Value
                text={value}
                className={valueClassName}
                hasTwoValueRows={hasTwoValueRows}
                valueWrap={valueWrap}
            />
        </div>
    )
}
const Title = ({
    text,
    className,
    titleWrap = true,
    hasTwoTitleRows,
    children,
}: {
    text?: string
    className?: string
    titleWrap?: boolean
    hasTwoTitleRows?: boolean
    children?: React.ReactNode
}) => {
    return (
        <p
            className={classNames(
                'font-bold text-[14px] whitespace-nowrap text-center text-green-700 border-[0.5px] border-black  flex items-center justify-center py-1 px-[5px]',
                className,
                {
                    'whitespace-pre-wrap': titleWrap,
                    'h-[82px]': hasTwoTitleRows,
                    'py-0': !text,
                },
            )}
        >
            {text ? text : children}
        </p>
    )
}
const Value = ({
    text,
    className,
    valueWrap = true,
    hasTwoValueRows,
}: {
    text: string | number
    className?: string
    valueWrap?: boolean
    hasTwoValueRows?: boolean
}) => {
    return (
        <p
            className={classNames(
                ' text-black border-[0.5px] text-[13px] text-center whitespace-nowrap  border-black  flex justify-center h-full py-1 px-[5px] font-semibold',
                className,
                {
                    'whitespace-pre-wrap': valueWrap,
                    'h-[82px]': hasTwoValueRows,
                },
            )}
        >
            {typeof text === 'string' ? toSentenceCase(text) : text}
        </p>
    )
}
const Heading = ({ text, className }: { text: string; className?: string }) => {
    return (
        <h5
            className={classNames(
                ' text-green-700 uppercase font-extrabold',
                className,
            )}
        >
            {text}
        </h5>
    )
}

export default FirstHalf
