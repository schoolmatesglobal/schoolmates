import { OptionType } from '@/@types/common'
import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import _ from 'lodash'
import { useStudentStore } from './studentStore'
import { useParams } from 'react-router-dom'

export const useStudents = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useStudentStore((state) => state)
    // const user = useSessionUser((state) => state.user)
    const { mergedClass, user } = useDesignation()

    const { id } = useParams()

    // getAllStudents
    const getStudents = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENTS', searchParams],
        queryFn: () => apiServices.getAllStudents(searchParams),
        refetchOnWindowFocus: true,
        select(data) {
            const sData = data.data?.map((s) => ({
                id: s.id,
                ...s.attributes,
            }))
            const sorted = sortArray(sData, 'id', 'asc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredStudent = (id) =>
                sorted?.find((s) => Number(s.new_id) === Number(id))

            console.log({
                sData,
                gsData: data,
                sorted,
            })

            return {
                filteredStudent,
                studentList: sorted,
                pagination: data.pagination,
            }
        },
    })

    // getStudentById
    const getStudentById = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENTS_ID', id],
        queryFn: () => apiServices.getStudent(id as string),
        enabled: Boolean(id),
        select(data) {
            const rt = data.data?.attributes

            console.log({
                gsbi: data,
                rt,
            })
            return rt
        },
    })

    /////// getStudentByClassName/////////////
    const getStudentByClassName = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENT_BY_CLASS_VIEW', mergedClass],
        queryFn: () => apiServices.getStudentByClass(mergedClass),
        enabled: Boolean(mergedClass),
        select(data) {
            const sData = data.data?.map((s) => ({
                ...s.attributes,
                id: s.id,
            }))
            const sorted = sortArray(sData, 'id', 'asc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredStudent = (id) =>
                sorted?.find((s) => Number(s.new_id) === Number(id))

            console.log({
                sData,
                gsData: data,
                sorted,
            })

            return {
                filteredStudent,
                studentList: sorted,
            }
        },
    })

    // getAllCampuses
    const getCampuses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CAMPUSES_STUDENTS'],
        queryFn: () => apiServices.getAllCampuses(),
    })

    // getAllPreschools
    const getPreschools = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRESCHOOLS_STAFFS'],
        queryFn: () => apiServices.getPreSchools(),
        select(data) {
            // console.log({
            //     dataP: data,
            // })
            const pData = data.data?.map((p) => ({
                id: p.id,
                name: p.attributes.name,
                campus: p.attributes.campus,
            }))
            const sorted = sortArray(pData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredPreschool = (id) => pData?.find((p) => p.id === id)

            return {
                filteredPreschool,
                preschoolList: sorted,
            }
        },
    })

    // getAllClasses
    const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CLASSES_STUDENTS'],
        queryFn: () => apiServices.getAllClasses(),
    })

    // get academic period ////
    const getAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_ACADEMIC_PERIOD'],
        queryFn: apiServices.getAcademicPeriod,
        enabled: true,
        select: (data) => {
            const res = data?.data
            const sessionOpts = res?.map((item) => ({
                value: item.session,
                label: item.session,
            }))
            const sorted = _?.sortBy(sessionOpts, 'value')
            const unique = uniqueArray(sorted, 'value')
            console.log({ capData: data, res, sessionOpts, sorted, unique })
            return unique ?? ([] as OptionType[])
        },
    })

    // updateStudent
    const updateStudent = useMutation({
        mutationFn: apiServices.updateStudent,
    })
    // addStudent
    const postStudent = useMutation({
        mutationFn: apiServices.addStudent,
    })
    // deleteStudent
    const deleteStudent = useMutation({
        mutationFn: apiServices.deleteStudent,
    })
    // enableStudent
    const enableStudent = useMutation({
        mutationFn: apiServices.enableStudentStatus,
    })
    // disableStudent
    const disableStudent = useMutation({
        mutationFn: apiServices.disableStudentStatus,
    })

    // getAdmissionNoSettings
    const getAdmissionNoSettings = useQuery({
        ...queryOptions,
        queryKey: ['GET_ADMISSION_NO_SETTINGS', user?.sch_id],
        queryFn: () => apiServices.getAdmissionNoSettings(user?.sch_id || ''),
        enabled: !!user?.sch_id,
    })

    // postAdmissionNoSettings
    const postAdmissionNoSettings = useMutation({
        mutationFn: apiServices.postAdmissionNoSettings,
    })

    // promote students
    const promoteStudents = useMutation({
        mutationFn: apiServices.promoteStudents,
    })

    useAutoSignOutOn401([
        getStudents.error,
        getCampuses.error,
        getClasses.error,
        getPreschools.error,
        getAcademicPeriod.error,
        getStudentByClassName.error,
        deleteStudent.error,
        postStudent.error,
        updateStudent.error,
        enableStudent.error,
        disableStudent.error,
        getAdmissionNoSettings.error,
        postAdmissionNoSettings.error,
        promoteStudents.error,
        getStudentById.error,
    ])

    return {
        user,
        updateStudent,
        addStudent: postStudent,
        deleteStudent,
        enableStudentStatus: enableStudent,
        disableStudentStatus: disableStudent,
        getStudents,
        getCampuses,
        getClasses,
        getPreschools,
        getAcademicPeriod,
        getAdmissionNoSettings,
        getStudentByClassName,
        getStudentById,
        postAdmissionNoSettings,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        promoteStudents,
    }
}
