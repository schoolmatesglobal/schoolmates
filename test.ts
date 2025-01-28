import { Card } from '@/components/ui'
import { useAtomValue } from 'jotai'
import ComputeHeader from './components/ComputeHeader'
import FirstHalf from './components/elementary/FirstHalf'
import StudentRow from './components/StudentRow'
import { useCompute } from './util/hook'
import { tagValuesAtom } from './util/store'
import Elementary from './components/elementary'

/** Example purpose only */
const ResultCompute = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    const {
        getStudentByClassName: {
            data: students,
            isFetching: isFetchingStudents,
            // isLoading: isLoadingStudents,
            // isError: isErrorStudents,
        },
    } = useCompute()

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

            {/* Elementary */}
            <Elementary />
        </div>
    )
}

export default ResultCompute
