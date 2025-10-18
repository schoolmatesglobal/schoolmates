import { OptionType } from '@/@types/common'
import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray, uniqueArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import _ from 'lodash'
import { useStudentStore } from './studentStore'

export const useStudents = (searchParams?: string) => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useStudentStore((state) => state)
    // const user = useSessionUser((state) => state.user)
    const { mergedClass, user } = useDesignation()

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

    // getFees for invoice creation
    const getFees = useQuery({
        ...queryOptions,
        queryKey: ['GET_FEES_FOR_INVOICE'],
        queryFn: () => apiServices.getFeeList(),
        select(data) {
            const fData = data.data?.map((f) => ({
                id: f.id,
                campus: f.attributes.campus || 'Main Campus',
                feetype: f.attributes.feetype,
                amount: f.attributes.amount,
                term: f.attributes.term,
                fee_status: f.attributes.fee_status,
                category: f.attributes.category,
            }))
            const sorted = sortArray(fData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )

            return {
                data: sorted,
                feeOptions:
                    sorted?.map((fee) => ({
                        value: fee.feetype,
                        label: fee.feetype,
                        amount: fee.amount,
                    })) || [],
            }
        },
    })

    // get all invoice
    const getInvoices = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_INVOICES'],
        queryFn: () => apiServices.getInvoices(),
        select(data) {
            const invoiceData =
                data.data?.map((invoice) => {
                    const attributes = invoice.attributes
                    return {
                        ...attributes,
                        id: invoice.id,
                    }
                }) || []

            const sorted = sortArray(invoiceData, 'id', 'desc', 'string')?.map(
                (invoice, i) => ({
                    ...invoice,
                    new_id: i + 1,
                }),
            )

            const filteredInvoice = (id) =>
                sorted?.find(
                    (invoice) => Number(invoice.student_id) === Number(id),
                )
            // sorted?.find((invoice) => invoice.id === id)

            // console.log({
            //     invoiceData,
            //     rawData: data,
            //     sorted,
            // })

            return {
                filteredInvoice,
                invoiceList: sorted || [],
            }
        },
    })

    // postInvoice
    const postInvoice = useMutation({
        mutationFn: apiServices.postInvoice,
    })

    // updateInvoice
    const updateInvoice = useMutation({
        mutationFn: apiServices.updateInvoice,
    })

    useAutoSignOutOn401([
        getStudents.error,
        getCampuses.error,
        getClasses.error,
        getPreschools.error,
        getAcademicPeriod.error,
        getStudentByClassName.error,
        getFees.error,
        postInvoice.error,
        updateInvoice.error,
        getInvoices.error,
    ])

    return {
        user,
        getStudents,
        getCampuses,
        getClasses,
        getPreschools,
        getAcademicPeriod,
        getStudentByClassName,
        getFees,
        getInvoices,
        postInvoice,
        updateInvoice,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
