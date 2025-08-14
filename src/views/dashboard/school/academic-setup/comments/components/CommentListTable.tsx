/* eslint-disable @typescript-eslint/no-explicit-any */
import { TableQueries } from '@/@types/common'
import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import wildCardSearch from '@/utils/wildCardSearch'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { CommentList } from '../util/constant'
import { useComments } from '../util/useComments'
import { ConfirmDialog } from '@/components/shared'

const CommentListTable = () => {
    const navigate = useNavigate()
    const {
        getComments,
        postComment: { isPending: postCommentPending },
        updateComment: { isPending: updateCommentPending },
        tableData,
        setTableData,
        filterValue,
        deleteComment,
    } = useComments()
    const comments = getComments.data
    const commentList = comments?.commentList
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [commentData, setCommentData] = useState<CommentList[] | undefined>(
        [],
    )
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')

    const handleDelete = (comment: any) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(comment.id)
    }

    const handleEdit = (comment: any) => {
        navigate(`/school/academic-setup/comments/${comment.id}`)
    }

    const handleConfirmDelete = () => {
        deleteComment.mutate(toDeleteId, {
            onSuccess: () => {
                getComments.refetch()
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
            onError: () => {
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
        })
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const columns: ColumnDef<CommentList>[] = useMemo(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center w-full flex justify-center">
                        S/N
                    </span>
                ),
                accessorKey: 'new_id',
                cell: (props) => (
                    <p className="text-center w-full">
                        {props.row.original.new_id}
                    </p>
                ),
            },
            // {
            //     header: () => (
            //         <p className="text-black font-bold text-center min-w-[200px]">
            //             PRINCIPAL/HOS NAME
            //         </p>
            //     ),
            //     accessorKey: 'hos_fullname',
            //     enableSorting: false,
            //     minSize: 200,
            //     cell: (props) => (
            //         <p className="text-center">
            //             {props.row.original.hos_fullname}
            //         </p>
            //     ),
            // },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[300px]">
                        COMMENT
                    </p>
                ),
                accessorKey: 'hos_comment',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.hos_comment}
                    </p>
                ),
            },

            {
                header: () => (
                    <p className="text-black font-bold text-end">ACTION</p>
                ),
                id: 'action',
                cell: (props) => (
                    <ActionColumn
                        onEdit={() => handleEdit(props.row.original)}
                        onDelete={() => handleDelete(props.row.original)}
                    />
                ),
            },
        ],
        [],
    )

    const handleSetTableData = (data: TableQueries) => setTableData(data)

    const handlePaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
    }

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
    }

    const handleSort = (sort: OnSortParam) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    const allFetching =
        getComments.isFetching || postCommentPending || updateCommentPending

    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 20,
                query: '',
                sort: { order: '', key: '' },
            })
        }
    }, [])

    useEffect(() => {
        if (isMounted.current) {
            if (sort?.key && sort?.order) {
                const key = sort?.key as string
                const order = sort?.order
                if (key === 'new_id') {
                    const data = cloneDeep(commentList)
                    data?.sort(sortBy(key, order === 'desc'))
                    setCommentData(data as CommentList[])
                } else {
                    setCommentData(commentList as CommentList[])
                }
            } else if (query) {
                const filteredData = wildCardSearch(
                    commentData ?? [],
                    query,
                    filterValue?.value as string,
                )
                setCommentData(filteredData as CommentList[])
            } else {
                const data = paginate(
                    commentList as CommentList[],
                    pageSize as number,
                    pageIndex as number,
                )
                setCommentData(data)
            }
        }
    }, [
        commentList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
    ])

    return (
        <>
            <DataTable
                withBorders
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={commentData}
                noData={!allFetching && commentData?.length === 0}
                loading={allFetching}
                pagingData={{
                    total: commentList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
            />
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteComment.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Comment"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    Are you sure you want to delete this comment? This action
                    can&apos;t be undone.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default CommentListTable

const ActionColumn = ({
    onEdit,
    onDelete,
}: {
    onEdit: () => void
    onDelete: () => void
}) => {
    return (
        <div className="flex items-center justify-end gap-5 ">
            <Tooltip title="Edit">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onEdit}
                >
                    <TbPencil />
                </div>
            </Tooltip>
            <Tooltip title="Delete">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onDelete}
                >
                    <TbTrash />
                </div>
            </Tooltip>
        </div>
    )
}
