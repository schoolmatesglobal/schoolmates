import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import paginate from '@/utils/paginate'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useFees } from '../util/useFees'
import { FeeList, formatCurrency } from '../util/constant'

const FeeListTable = () => {
    const navigate = useNavigate()
    const {
        getFees,
        addFee: { isPending: addFeePending },
        updateFee: { isPending: updateFeePending },
        deleteFee: { mutate: mutateDeleteFee, isPending: deleteFeePending },
        tableData,
        setTableData,
        filterValue,
    } = useFees()
    const fees = getFees?.data
    const feeList = fees?.data
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [feeData, setFeeData] = useState<FeeList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')

    const handleDelete = (id: string) => {
        setToDeleteId(id)
        setDeleteConfirmationOpen(true)
    }

    const handleEdit = (id: string) => {
        navigate(`/finance/account/fees/fee-edit/${id}`)
    }

    const handleConfirmDelete = () => {
        mutateDeleteFee(toDeleteId, {
            onSuccess: () => {
                getFees?.refetch()
                toastUtil('Fee Deleted', 'Fee deleted successfully', 'success')
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
            onError: (err) => {
                console.log({ err })
                toastUtil('Fee Not Deleted', 'Fee deletion failed', 'danger')
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
        })
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const handleSetTableData = (data: typeof tableData) => setTableData(data)

    const handlePaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
    }

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = value
        handleSetTableData(newTableData)
    }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    const ActionColumn = ({ row }: { row: FeeList }) => {
        return (
            <div className="flex items-center justify-end gap-5">
                <Tooltip title="Edit">
                    <div
                        className={`text-xl cursor-pointer select-none font-semibold`}
                        role="button"
                        onClick={() => handleEdit(row.id)}
                    >
                        <TbPencil />
                    </div>
                </Tooltip>
                <Tooltip title="Delete">
                    <div
                        className={`text-xl cursor-pointer select-none font-semibold`}
                        role="button"
                        onClick={() => handleDelete(row.id)}
                    >
                        <TbTrash />
                    </div>
                </Tooltip>
            </div>
        )
    }

    const columns = useMemo<ColumnDef<FeeList>[]>(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center w-full flex justify-center">
                        S/N
                    </span>
                ),
                accessorKey: 'new_id',
                cell: (props) => (
                    <p className="text-center w-full">{props.row.original.new_id}</p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[250px]">
                        CAMPUS
                    </p>
                ),
                accessorKey: 'campus',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center capitalize">
                        {props.row.original.campus}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[150px]">
                        FEE TYPE
                    </p>
                ),
                accessorKey: 'feetype',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center capitalize">
                        {props.row.original.feetype}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[150px]">
                        TERM
                    </p>
                ),
                accessorKey: 'term',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center capitalize">
                        {props.row.original.term}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[150px]">
                        FEE AMOUNT
                    </p>
                ),
                accessorKey: 'amount',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center font-semibold">
                        {formatCurrency(props.row.original.amount)}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-end">ACTION</p>
                ),
                id: 'action',
                cell: ({ row }) => <ActionColumn row={row.original} />,
            },
        ],
        [],
    )

    const allFetching = getFees?.isFetching || addFeePending || updateFeePending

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
                const key = sort?.key
                const order = sort?.order
                if (key === 'new_id') {
                    const data = cloneDeep(feeList || [])
                    data.sort((a: FeeList, b: FeeList) => {
                        const aVal = a[key as keyof FeeList] as number
                        const bVal = b[key as keyof FeeList] as number
                        return order === 'desc' ? bVal - aVal : aVal - bVal
                    })
                    setFeeData(data)
                } else {
                    setFeeData(feeList || [])
                }
            } else if (query) {
                return
            } else {
                const data = paginate(
                    feeList || [],
                    pageSize || 20,
                    pageIndex || 1,
                )
                setFeeData(data)
            }
        }
    }, [
        feeList,
        sort?.key,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
    ])

    return (
        <>
            <DataTable<FeeList>
                withBorders
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10"
                columns={columns}
                data={feeData}
                noData={!allFetching && feeData?.length === 0}
                loading={allFetching}
                pagingData={{
                    total: feeList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
            />
            <ConfirmDialog
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Fee"
                // loading={deleteFeePending}
                 confirmButtonProps={{ loading: deleteFeePending }}
                onClose={() => setDeleteConfirmationOpen(false)}
                onRequestClose={() => setDeleteConfirmationOpen(false)}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    Are you sure you want to delete this fee? This action cannot
                    be undone.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default FeeListTable
