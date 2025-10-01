import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useSessionUser } from '@/store/authStore'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useClassStore } from './classStore'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

export const useClasses = (className?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useClassStore((state) => state)
    const user = useSessionUser((state) => state.user)

    // getAllClasses
    const getClasses = useQuery({
        ...queryOptions,
        queryKey: ['GET_CLASSES'],
        queryFn: () => apiServices.getAllClasses(),
        // enabled: !user?.is_preschool,
        select(data) {
            const cData = data.data?.map((c) => ({
                id: c.id,
                class_name: c.attributes.class_name,
                campus: c.attributes.campus,
                sub_class: Array.isArray(c.attributes.sub_class)
                    ? c.attributes.sub_class
                    : [],
            }))
            const sorted = sortArray(cData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredClass = (id) => cData?.find((c) => c.id === id)

            // console.log({ user })
            return {
                filteredClass,
                classList: sorted,
            }
        },
    })

    /////// getStudentByClassName/////////////
    const getStudentByClassName = useQuery({
        ...queryOptions,
        queryKey: ['GET_STUDENT_BY_CLASS_VIEW', className],
        queryFn: () => apiServices.getStudentByClass(className),
        enabled: Boolean(className),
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

    // promote all students
    const promoteClass = useMutation({
        mutationFn: apiServices.promoteStudents,
    })

    // updateClass
    const updateClass = useMutation({
        mutationFn: apiServices.updateClass,
    })
    // addClass
    const postClass = useMutation({
        mutationFn: apiServices.addClass,
    })
    // deleteClass
    const deleteClass = useMutation({
        mutationFn: apiServices.deleteClass,
    })

    useAutoSignOutOn401([
        getClasses.error,
        deleteClass.error,
        postClass.error,
        updateClass.error,
        getStudentByClassName?.error,
        promoteClass?.error,
    ])

    return {
        user,
        updateClass,
        postClass,
        deleteClass,
        getClasses,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
        getStudentByClassName,
        promoteClass,
    }
}
