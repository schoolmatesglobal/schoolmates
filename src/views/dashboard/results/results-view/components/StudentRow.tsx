import { Card, Skeleton } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { toSentenceCase } from '@/utils/logics'
import { useAtom, useAtomValue } from 'jotai'
import { useEffect, useState } from 'react'
// import AvatarComp from './AvatarComp'
import AvatarComp from '@/components/my_components/AvatarComp'
import useResponsive from '@/utils/hooks/useResponsive'
import {
    activeIdAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    tagValuesAtom,
} from '../util/store'
import { useView } from '../util/useView'

type Props = {
    students: any[] | undefined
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

    const { isStudent, user } = useView()

    const newStudents = isStudent
        ? students?.filter((st) => st.email_address === user.email_address)
        : students

    const [selectedStudent, setSelectedStudent] = useAtom(selectedStudentAtom)
    const [activeId, setActiveId] = useAtom(activeIdAtom)
    const [hasShadow, setHasShadow] = useState(false)
    const tagValues = useAtomValue(tagValuesAtom)

    const subjectsLoading = useAtomValue(subjectsLoadingAtom)

    useEffect(() => {
        // if (students?.length && !selectedStudent && !activeId) {
        // if (isFetching) return
        if (
            Array.isArray(students) &&
            students?.length > 0 &&
            !selectedStudent
        ) {
            const st = students?.find(
                (st) => st.email_address === user.email_address,
            )

            const newSt = isStudent ? st : students[0]

            setSelectedStudent(newSt as GetStudentByClassD)
            setActiveId(newSt?.admission_number)
        }
    }, [students, tagValues?.class?.value, tagValues?.period?.value])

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

    // console.log({ selectedStudent, isStudent, user })

    return (
        <Card
            className={classNames('transition-all', {
                'shadow-lg backdrop-blur-md bg-white/50': hasShadow,
            })}
        >
            <>
                {Boolean(newStudents) && (
                    <div
                        className={classNames(
                            'w-full flex items-center space-x-[20px] overflow-x-auto scrollbar-thin py-1 px-2',
                        )}
                    >
                        {newStudents?.map((st, i) => {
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
                {Boolean(newStudents) === false && (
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
