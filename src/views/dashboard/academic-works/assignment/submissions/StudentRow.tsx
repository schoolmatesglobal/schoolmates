import { Card, Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
import AvatarComp from '@/components/my_components/AvatarComp'
import {
    activeIdAtom,
    selectedStudentAtom,
    submissionLoadingAtom,
} from './util/store'

type Props = {
    //eslint-disable-next-line
    students: any[] | undefined
    isFetching: boolean
}

const StudentRow = ({ students, isFetching }: Props) => {
    const [selectedStudent, setSelectedStudent] = useAtom(selectedStudentAtom)
    const [activeId, setActiveId] = useAtom(activeIdAtom)
    const [hasShadow, setHasShadow] = useState(false)

    const submissionLoading = useAtomValue(submissionLoadingAtom)

    useEffect(() => {
        if (
            Array.isArray(students) &&
            students?.length > 0 &&
            !selectedStudent
        ) {
            setSelectedStudent(students[0])
            setActiveId(students[0].admission_number)
        }
    }, [students])

    useEffect(() => {
        const handleScroll = () => {
            setHasShadow(window.scrollY >= 65)
        }

        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    // console.log({ students })

    return (
        <Card
            className={classNames('transition-all', {
                'shadow-lg backdrop-blur-md bg-white/50': hasShadow,
            })}
        >
            <>
                {!isFetching &&
                    Array.isArray(students) &&
                    students?.length > 0 && (
                        <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin pb-0 pt-1 px-2">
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
                                            window.scrollTo({
                                                top: 0,
                                                behavior: 'smooth',
                                            })
                                            setActiveId(st.admission_number)
                                            setSelectedStudent(st)
                                        }}
                                    >
                                        <AvatarComp
                                            active={false}
                                            value={st}
                                            activeId={activeId}
                                            loading={submissionLoading}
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
                {(isFetching || students?.length === 0) && (
                    <div className="w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 ">
                        {Array.from(new Array(3))?.map((_, i) => {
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
                                            height={8}
                                        />
                                        <Skeleton
                                            width={50}
                                            animation={isFetching}
                                            height={8}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </>
        </Card>
    )
}

export default StudentRow
