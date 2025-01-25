import { Skeleton } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import AvatarComp from './AvatarComp'

type Props = {
    students: GetStudentByClassD[]
    activeId: string
    setActiveId: (id: string) => void
    isFetching: boolean
    setSelectedStudent: (value: GetStudentByClassD | null) => void
}

const StudentRow = ({
    students,
    activeId,
    setActiveId,
    isFetching,
    setSelectedStudent,
}: Props) => {
    return (
        <>
            {Boolean(students) && (
                <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 px-2">
                    {students?.map((st, i) => {
                        return (
                            <div
                                key={i}
                                className={classNames(
                                    'flex flex-col items-center cursor-pointer group',
                                    {
                                        '': true,
                                    },
                                )}
                                onClick={() => {
                                    setActiveId(st.admission_number)
                                    setSelectedStudent(st)
                                }}
                            >
                                <AvatarComp
                                    active={false}
                                    value={st}
                                    activeId={activeId}
                                />
                                <div
                                    className={classNames(
                                        'flex flex-col items-center justify-center mt-[5px]',
                                        {
                                            'text-primary font-semibold':
                                                st.admission_number ===
                                                activeId,
                                        },
                                    )}
                                >
                                    <p className="text-[12px] whitespace-nowrap">
                                        {toSentenceCase(st.firstname)}
                                    </p>
                                    <p className="text-[12px] mt-[-2px] whitespace-nowrap">
                                        {toSentenceCase(st.surname)}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
            {Boolean(students) === false && (
                <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 ">
                    {Array.from(new Array(5))?.map((_, i) => {
                        return (
                            <div
                                key={i}
                                className={classNames(
                                    'flex flex-col items-center cursor-pointer group',
                                )}
                            >
                                <Skeleton
                                    variant="circle"
                                    height={45}
                                    width={45}
                                    animation={isFetching}
                                />
                                <div
                                    className={classNames(
                                        'flex flex-col items-center justify-center mt-[5px] space-y-[5px]',
                                    )}
                                >
                                    <Skeleton
                                        width={50}
                                        animation={isFetching}
                                    />
                                    <Skeleton
                                        width={50}
                                        animation={isFetching}
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </>
    )
}

export default StudentRow
