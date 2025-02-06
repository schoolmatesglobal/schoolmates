import { Card, Skeleton } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
// import AvatarComp from './AvatarComp'
import {
    activeIdAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
} from '../util/store'
import { Affix } from '@/components/shared'
import useResponsive from '@/utils/hooks/useResponsive'
import AvatarComp from '@/components/my_components/AvatarComp'

type Props = {
    students: GetStudentByClassD[] | undefined
    isFetching: boolean
}

// const Wrapper = ({ children }: { children: React.ReactNode }) => {
//     const { larger } = useResponsive()

//     if (larger.lg) {
//         return (
//             <Affix offset={65} className="transition">
//                 {children}
//             </Affix>
//         )
//     } else {
//         return <div className="transition">{children}</div>
//     }
// }

const StudentRow = ({ students, isFetching }: Props) => {
    const { larger } = useResponsive()
    // const { setSelectedStudent, activeId } = useResultComputeStore()

    const [selectedStudent, setSelectedStudent] = useAtom(selectedStudentAtom)
    const [activeId, setActiveId] = useAtom(activeIdAtom)
    const [hasShadow, setHasShadow] = useState(false)

    const subjectsLoading = useAtomValue(subjectsLoadingAtom)

    useEffect(() => {
        if (students?.length && !selectedStudent && !activeId) {
            setSelectedStudent(students[0])
            setActiveId(students[0].admission_number)
        }
    }, [students])

    const arrayLength = larger.lg ? 8 : 3

    useEffect(() => {
        const handleScroll = () => {
            setHasShadow(window.scrollY >= 65)
        }

        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    // console.log({ subjectsLoadingAtom })

    return (
        <Card
            className={classNames('transition-all', {
                'shadow-lg backdrop-blur-md bg-white/50': hasShadow,
            })}
        >
            <>
                {Boolean(students) && (
                    <div
                        className={classNames(
                            'w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 px-2',
                        )}
                    >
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
                                        loading={subjectsLoading}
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
                        {Array.from(new Array(arrayLength))?.map((_, i) => {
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

{
    /* {tagValues?.period && subjects.length === 0 && (
                        <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                            <div className="flex flex-col items-center space-y-3">
                                <img
                                    src="/img/others/404.png"
                                    className="h-[150px] md:h-[250px] w-fit object-contain"
                                />
                                <p className="text-[25px] font-bold">No Data</p>
                            </div>
                        </div>
                    )} */
}
