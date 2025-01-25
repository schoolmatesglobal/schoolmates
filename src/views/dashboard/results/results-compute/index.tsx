import { Card, Input, Skeleton } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import { useState } from 'react'
import BodyFooter from './components/BodyFooter'
import BodyHeader from './components/BodyHeader'
import ComputeHeader from './components/ComputeHeader'
import StudentRow from './components/StudentRow'
import { OptionState } from './util/constant'
import { useCompute } from './util/hook'

/** Example purpose only */
const ResultCompute = () => {
    const [selectedStudent, setSelectedStudent] =
        useState<GetStudentByClassD | null>(null)
    const [ptsModal, setPtsModal] = useState(false)
    const [activeId, setActiveId] = useState<string | null>(null)
    const [ptsValues, setPtsValues] = useState<OptionState>({
        period: null,
        term: null,
        session: null,
    })

    const [tagValues, setTagValues] = useState<OptionState>({
        period: null,
        term: null,
        session: null,
    })

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
            isError: isErrorStudents,
        },
        getSubjectByClass: {
            data: subjects,
            isFetching: isFetchingSubjects,
            isError: isErrorSubjects,
        },
    } = useCompute()


    console.log({
        students,
        subjects,
        bs: Boolean(subjects),
        isFetchingSubjects,
    })

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card
                header={{
                    content: (
                        <ComputeHeader
                            ptsModal={ptsModal}
                            setPtsModal={setPtsModal}
                            ptsValues={ptsValues}
                            setPtsValues={setPtsValues}
                            tagValues={tagValues}
                            setTagValues={setTagValues}
                            // selectedStudent={selectedStudent}
                            setSelectedStudent={setSelectedStudent}
                        />
                    ),
                    bordered: false,
                }}
            >
                <>
                    {/* {tagValues?.period && ( */}
                    {true && (
                        <div className="border-t pt-5">
                            <div className="">
                                <StudentRow
                                    activeId={activeId}
                                    setActiveId={setActiveId}
                                    students={students}
                                    isFetching={isFetchingStudents}
                                    setSelectedStudent={setSelectedStudent}
                                />
                            </div>
                        </div>
                    )}
                </>
            </Card>

            {/* result body */}
            <Card
                header={{
                    // content: true && (
                    content: tagValues?.period && (
                        <BodyHeader
                            ptsModal={ptsModal}
                            setPtsModal={setPtsModal}
                            ptsValues={ptsValues}
                            setPtsValues={setPtsValues}
                            tagValues={tagValues}
                            setTagValues={setTagValues}
                            selectedStudent={selectedStudent}
                        />
                    ),
                    bordered: false,
                }}
                footer={{
                    content: tagValues?.period && <BodyFooter />,
                    bordered: false,
                }}
            >
                <div className="min-h-[50vh] md:min-h-[70vh]">
                    {/* {!tagValues?.period && ( */}
                    {!true && (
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
                    {/* {tagValues?.period && ( */}
                    {true && (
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
                                    {Boolean(subjects) &&
                                        subjects?.map((sb, i) => {
                                            return (
                                                <div
                                                    key={sb.id}
                                                    className="flex flex-col space-y-3 col-span-2"
                                                >
                                                    <p className="whitespace-nowrap">
                                                        {i + 1}. {sb.name}
                                                    </p>
                                                    <Input
                                                        type="number"
                                                        placeholder="Enter Score"
                                                        className="w-full"
                                                        defaultValue={sb.value}
                                                    />
                                                </div>
                                            )
                                        })}
                                    {Boolean(subjects) === false &&
                                        Array.from(new Array(8))?.map(
                                            (_, i) => {
                                                return (
                                                    <div
                                                        key={i}
                                                        className="flex flex-col space-y-3 col-span-2"
                                                    >
                                                        <Skeleton
                                                            animation={
                                                                isFetchingSubjects
                                                            }
                                                        />
                                                        <Skeleton
                                                            height={50}
                                                            animation={
                                                                isFetchingSubjects
                                                            }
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
                                <Input
                                    textArea
                                    type="text"
                                    placeholder="Enter comment"
                                    className="w-full"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    )
}

export default ResultCompute
