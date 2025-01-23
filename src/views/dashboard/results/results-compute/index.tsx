import { Card } from '@/components/ui'
import { useState } from 'react'
import ComputeHeader from './components/ComputeHeader'
import StudentRow from './components/StudentRow'
import { OptionState } from './util/constant'
import { useCompute } from './util/hook'

/** Example purpose only */
const ResultCompute = () => {
    // const user = useSessionUser((state) => state.user)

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
        },
    } = useCompute()

    console.log({ students })

    return (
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
                    />
                ),
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]">
                {/* {false && ( */}
                {!tagValues?.period && (
                    <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                        <img
                            src="/img/others/result_teacher.png"
                            className="h-[300px] md:h-[400px] w-fit object-contain"
                        />
                    </div>
                )}
                {/* {true && ( */}
                {tagValues?.period && (
                    <div className="">
                        <div className="border-b pb-5">
                            <StudentRow
                                activeId={activeId}
                                setActiveId={setActiveId}
                                students={students}
                                isFetching={isFetchingStudents}
                            />
                        </div>
                    </div>
                )}
            </div>
        </Card>
    )
}

export default ResultCompute
