import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useFeeStore } from './feeStore'

export const useFees = () => {
    
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useFeeStore((state) => state)
    const { user } = useDesignation()

    // getFeeList
    const getFees = useQuery({
        ...queryOptions,
        queryKey: ['GET_FEES'],
        queryFn: () => apiServices.getFeeList(),
        select(data) {
            const fData = data.data?.map((f) => ({
                id: f.id,
                campus: f.attributes.campus,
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
            const filteredFee = (id) => fData?.find((f) => f.id === String(id))

            console.log({
                feesData: data,
                fData,
                sorted,
            })

            return {
                filteredFee,
                data: sorted,
            }
        },
    })

    // updateFee
    const updateFee = useMutation({
        mutationFn: apiServices.updateFee,
    })
    // addFee
    const addFee = useMutation({
        mutationFn: apiServices.postFee,
    })
    // deleteFee
    const deleteFee = useMutation({
        mutationFn: apiServices.deleteFee,
    })

    useAutoSignOutOn401([
        getFees.error,
        deleteFee.error,
        addFee.error,
        updateFee.error,
    ])

    return {
        user,
        updateFee,
        addFee,
        deleteFee,
        getFees,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
