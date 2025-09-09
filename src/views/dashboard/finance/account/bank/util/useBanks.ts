import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { PostBankPayload, UpdateBankPayload } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useBankStore } from './bankStore'

export const useBanks = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useBankStore((state) => state)
    const { user } = useDesignation()

    // getBankList
    const getBanks = useQuery({
        ...queryOptions,
        queryKey: ['GET_BANKS'],
        queryFn: () => apiServices.getBankList(),
        select(data) {
            const bData = data.data?.map((b) => ({
                id: b.id,
                bank_name: b.attributes.bank_name,
                account_name: b.attributes.account_name,
                account_number: b.attributes.account_number,
                opening_balance: b.attributes.opening_balance,
                account_purpose: b.attributes.account_purpose,
            }))
            const sorted = sortArray(bData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )
            const filteredBank = (id) => bData?.find((b) => b.id === String(id))

            return {
                filteredBank,
                data: sorted,
            }
        },
    })

    // updateBank
    const updateBank = useMutation({
        mutationFn: (data: UpdateBankPayload) => apiServices.updateBank(data),
    })
    // addBank
    const addBank = useMutation({
        mutationFn: (data: PostBankPayload) =>
            apiServices.postBank({ body: data }),
    })
    // deleteBank
    const deleteBank = useMutation({
        mutationFn: (id: string) => apiServices.deleteBank(id),
    })

    useAutoSignOutOn401([
        getBanks.error,
        deleteBank.error,
        addBank.error,
        updateBank.error,
    ])

    return {
        user,
        updateBank,
        addBank,
        deleteBank,
        getBanks,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
