import { Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'
import { studentQueryType } from '../util/hook'
import AvatarComp from './AvatarComp'

type Props = {
    students: studentQueryType[]
    activeId: string
    setActiveId: (id: string) => void
    isFetching: boolean
}

const StudentRow = ({
    students,
    activeId,
    setActiveId,
    isFetching = false,
}: Props) => {
    return (
        <>
            {!isFetching && students.length > 0 && (
                <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 ">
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
                                    <p className="text-[12px]">
                                        {st.firstname}
                                    </p>
                                    <p className="text-[12px] mt-[-2px]">
                                        {st.surname}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
            {!isFetching && students.length === 0 && (
                <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 ">
                    {[0, 1, 2, 3, 4]?.map((st, i) => {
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
                                    animation={false}
                                />
                                <div
                                    className={classNames(
                                        'flex flex-col items-center justify-center mt-[5px] space-y-[5px]',
                                    )}
                                >
                                    <Skeleton width={50} animation={false} />
                                    <Skeleton width={50} animation={false} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
            {isFetching && (
                <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 ">
                    {[0, 1, 2, 3, 4]?.map((st, i) => {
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
                                />
                                <div
                                    className={classNames(
                                        'flex flex-col items-center justify-center mt-[5px] space-y-[5px]',
                                    )}
                                >
                                    <Skeleton width={50} />
                                    <Skeleton width={50} />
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
