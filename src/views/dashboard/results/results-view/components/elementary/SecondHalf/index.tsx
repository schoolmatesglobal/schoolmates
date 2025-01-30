import React, { useEffect } from 'react'
import { abacusAtom, computedSubjectsAtom2, extraActivitiesAtom, hosCommentAtom, resultStatusAtom2, schoolOpenedAtom, scoreTypeAtom, selectedStudentAtom, subjectsLoadingAtom, subjectsLoadingAtom2, teacherCommentAtom2, timesAbsentAtom, timesPresentAtom } from '../../../util/store'
import { useAtom, useAtomValue, useSetAtom } from 'jotai'
import { Card } from '@/components/ui'
import SecondHalfHeader from './SecondHalfHeader'
import { useView } from '../../../util/hook'

const SecondHalf = () => {
    const selectedStudent = useAtomValue(selectedStudentAtom)
   
       const scoreType = useAtomValue(scoreTypeAtom)
   
       const setResultStatus = useSetAtom(resultStatusAtom2)
       const [schoolOpened, setSchoolOpened] = useAtom(schoolOpenedAtom)
       const [timesPresent, setTimesPresent] = useAtom(timesPresentAtom)
       const [abacus, setAbacus] = useAtom(abacusAtom)
       const [extraActivities, setExtraActivities] = useAtom(extraActivitiesAtom)
       const timesAbsent = useAtomValue(timesAbsentAtom)
   
       const [subjectsLoading, setSubjectsLoading] = useAtom(subjectsLoadingAtom2)
       const [teacherComment, setTeacherComment] = useAtom(teacherCommentAtom2)
       const [hosComment, setHosComment] = useAtom(hosCommentAtom)
       const [computedSubjects, setComputedSubjects] = useAtom(
           computedSubjectsAtom2,
       )
   
       const {
           getSubjectByClass: { data: subjects, isFetching: isFetchingSubjects },
           getActivities: { data: activities, isFetching: isFetchingActivities },
           getEndOfTermResult: {
               data: getEndOfTermResults,
               isFetching: isFetchingEndOfTermResults,
           },
           releaseResult,
           withholdResult,
       } = useView()
   
       const allFetchings =
           isFetchingSubjects ||
           isFetchingEndOfTermResults ||
           isFetchingActivities ||
           releaseResult.isPending ||
           withholdResult.isPending
   
       useEffect(() => {
           const adjustResults = () => {
               if (
                   getEndOfTermResults?.results2 !== undefined &&
                   getEndOfTermResults?.results2?.length > 0 &&
                   getEndOfTermResults?.results2?.length != subjects?.length
               ) {
                   return subjects?.map((sb, i) => {
                       const rs = getEndOfTermResults?.results2?.find(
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
                   return getEndOfTermResults?.results2
               }
           }
   
           const finalSubjects =
               getEndOfTermResults?.results2 !== undefined &&
               getEndOfTermResults.results2.length > 0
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
           setTeacherComment(getEndOfTermResults?.teacher_comment)
           setResultStatus(getEndOfTermResults?.status)
           setSchoolOpened(getEndOfTermResults?.school_opened)
           setTimesPresent(getEndOfTermResults?.times_present)
           setAbacus({
               name: getEndOfTermResults?.abacus?.name
                   ? {
                         value: getEndOfTermResults?.abacus?.name,
                         label: getEndOfTermResults?.abacus?.name,
                     }
                   : null,
           })
           setExtraActivities(getEndOfTermResults?.extra_curricular_activities)
           setHosComment(getEndOfTermResults?.hos_comment)
       }, [selectedStudent, getEndOfTermResults?.results2, allFetchings])
   
       console.log({
           // midtermResults,
           // subjectsLoading,
           // resultType,
           abacus,
           scoreType,
           computedSubjects,
           subjects,
           activities,
           getEndOfTermResults,
           extraActivities,
       })
    return (
        <Card
            header={{
                content: <SecondHalfHeader subjectsLoading={subjectsLoading} />,
                bordered: false,
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]">
                <p className="">Second Half Result</p>
            </div>
        </Card>
    )
}

export default SecondHalf
