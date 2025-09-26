import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { useQuery } from '@tanstack/react-query'

export const useHome = () => {
    const apiServices = new APIServices()

    // get current academic period ////
    const getCurrentAcademicPeriod = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: true,
        select: (data) => {
            // console.log({ capData: data })
            const res = data?.data
            return res ?? ({} as GetCurrentAcademicPeriodD)
        },
    })

    const getSchoolPopulation = useQuery({
        ...queryOptions,
        queryKey: ['GET_SCHOOL_POPULATION'],
        queryFn: apiServices.getSchoolPopulation,
        enabled: true,
        select: (data) => {
            const res = data?.data
            return res
        },
    })

    const getAllExpectedIncome = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_EXPECTED_INCOME'],
        queryFn: apiServices.getAllExpectedIncome,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    const getAllReceivedIncome = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_RECEIVED_INCOME'],
        queryFn: apiServices.getAllReceivedIncome,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    const getAllAccountBalances = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_ACCOUNT_BALANCES'],
        queryFn: apiServices.getAllAccountBalances,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    const getAllDiscounts = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_DISCOUNTS'],
        queryFn: apiServices.getAllDiscounts,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    const getAllOutstanding = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_OUTSTANDING'],
        queryFn: apiServices.getAllOutstanding,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    const getAllExpenses = useQuery({
        ...queryOptions,
        queryKey: ['GET_ALL_EXPENSES'],
        queryFn: apiServices.getAllExpenses,
        enabled: true,
        select: (data) => {
            return data?.data || 0
        },
    })

    useAutoSignOutOn401([
        getCurrentAcademicPeriod.error,
        getSchoolPopulation.error,
        getAllExpectedIncome.error,
        getAllReceivedIncome.error,
        getAllAccountBalances.error,
        getAllDiscounts.error,
        getAllOutstanding.error,
        getAllExpenses.error,
    ])

    return {
        getCurrentAcademicPeriod,
        getSchoolPopulation,
        getAllExpectedIncome,
        getAllReceivedIncome,
        getAllAccountBalances,
        getAllDiscounts,
        getAllOutstanding,
        getAllExpenses,
    }
}
