import { queryOptions } from '@/config'
import APIServices from '@/services/api-services'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
import { sortArray } from '@/utils/logics'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useCommentStore } from './commentStore'

export const useComments = () => {
    const apiServices = new APIServices()
    const { tableData, setTableData, filterValue, setFilterValue } =
        useCommentStore((state) => state)

    // getAllComments
    const getComments = useQuery({
        ...queryOptions,
        queryKey: ['GET_PRINCIPAL_COMMENTS'],
        queryFn: () => apiServices.getPrincipalComments(),
        select(data) {
            const sData = data.data?.map((c) => ({
                id: c.id,
                hos_fullname: c.attributes.hos_fullname,
                hos_comment: c.attributes.hos_comment,
                signature: c.attributes.signature,
                hos_id: c.attributes.hos_id,
            }))

            const sorted = sortArray(sData, 'id', 'desc', 'number')?.map(
                (st, i) => ({
                    ...st,
                    new_id: i + 1,
                }),
            )

            const filteredComment = (id?: string) =>
                sData?.find((c) => c.id === id)

            return {
                filteredComment,
                commentList: sorted,
            }
        },
    })

    // updateComment
    const updateComment = useMutation({
        mutationFn: apiServices.updatePrincipalComment,
    })

    // addComment
    const postComment = useMutation({
        mutationFn: apiServices.postPrincipalComment,
    })

    // deleteComment
    const deleteComment = useMutation({
        mutationFn: apiServices.deletePrincipalComment,
    })

    useAutoSignOutOn401([
        getComments.error,
        deleteComment.error,
        postComment.error,
        updateComment.error,
    ])

    return {
        updateComment,
        postComment,
        deleteComment,
        getComments,
        tableData,
        setTableData,
        filterValue,
        setFilterValue,
    }
}
