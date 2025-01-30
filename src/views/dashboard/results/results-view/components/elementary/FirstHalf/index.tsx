import { Card } from '@/components/ui'
import React, { useEffect } from 'react'
import FirstHalfHeader from './FirstHalfHeader'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import {
    computedSubjectsAtom,
    resultStatusAtom,
    scoreTypeAtom,
    selectedStudentAtom,
    subjectsLoadingAtom,
    teacherCommentAtom,
} from '../../../util/store'
import { useView } from '../../../util/hook'

const FirstHalf = () => {
    const scoreType = useAtomValue(scoreTypeAtom)
    const setResultStatus = useSetAtom(resultStatusAtom)
    const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom)
    const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom)
    const [computedSubjects, setComputedSubjects] =
        useAtom(computedSubjectsAtom)
    const selectedStudent = useAtomValue(selectedStudentAtom)

    const {
        getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
        getMidTermResult: {
            data: midtermResults,
            isFetching: isFetchingMidtermResults,
        },
        releaseResult,
        withholdResult,
    } = useView()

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
    }, [selectedStudent, midtermResults?.results2, allFetchings])

    return (
        <Card
            header={{
                content: <FirstHalfHeader subjectsLoading={subjectsLoading} />,
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]"></div>
        </Card>
    )
}

export default FirstHalf
