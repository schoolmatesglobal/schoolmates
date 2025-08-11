import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useStudentStore } from './studentStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { OptionType } from '@/@types/common'
import _ from 'lodash'

export const useStudents = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useStudentStore((state) => state)
    const user = useSessionUser((state) => state.user)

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
            const filteredStudent = (id) => sData?.find((s) => s.id == id || s.id === parseInt(id))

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
        queryKey: ['GET_ACADEMIC_PERIOD_STUDENTS'],
        queryFn: apiServices.getAcademicPeriod,
        enabled: true,
        select: (data) => {
            const res = data?.data
            const sessionOpts = res?.map((item) => ({
                value: item.session,
                label: item.session,
            }))
            const sorted = _?.sortBy(sessionOpts, 'value')
            console.log({ capData: data, res, sessionOpts, sorted })
            return sorted ?? ([] as OptionType[])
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

    useAutoSignOutOn401([
        getStudents.error,
        getCampuses.error,
        getClasses.error,
        getPreschools.error,
        getAcademicPeriod.error,
        deleteStudent.error,
        postStudent.error,
        updateStudent.error,
        enableStudent.error,
        disableStudent.error,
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
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
