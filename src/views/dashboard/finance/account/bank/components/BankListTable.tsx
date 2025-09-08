import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import paginate from '@/utils/paginate'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useBanks } from '../util/useBanks'
import { BankList } from '../util/constant'

const BankListTable = () => {
    const navigate = useNavigate()
    const {
        getBanks,
        addBank: { isPending: addBankPending },
        updateBank: { isPending: updateBankPending },
        deleteBank: { mutate: mutateDeleteBank, isPending: deleteBankPending },
        tableData,
        setTableData,
        filterValue,
    } = useBanks()
    const banks = getBanks?.data
    const bankList = banks?.data
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [bankData, setBankData] = useState<BankList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')

    const handleDelete = (row: BankList) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }

    const handleEdit = (row: BankList) => {
        navigate(`/finance/account/bank/${row.id}`)
    }

    const handleConfirmDelete = () => {
        mutateDeleteBank(toDeleteId, {
            onSuccess: () => {
                getBanks?.refetch()
                toastUtil(
                    'Bank Deleted',
                    'Bank deleted successfully',
                    'success',
                )
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
            onError: (err) => {
                console.log({ err })
                toastUtil('Bank Not Deleted', 'Bank deletion failed', 'danger')
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
        })
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const columns: ColumnDef<BankList>[] = useMemo(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center w-full flex justify-center">
                        S/N
                    </span>
                ),
                accessorKey: 'id',
                cell: (props) => (
                    <p className="text-center w-full">{props.row.index + 1}</p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[150px]">
                        BANK NAME
                    </p>
                ),
                accessorKey: 'bank_name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.bank_name}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">
                        ACCOUNT NAME
                    </p>
                ),
                accessorKey: 'account_name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.account_name}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">
                        ACCOUNT NUMBER
                    </p>
                ),
                accessorKey: 'account_number',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.account_number}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">
                        OPENING BALANCE
                    </p>
                ),
                accessorKey: 'opening_balance',
                enableSorting: false,
                minSize: 300,
                cell: (props) => {
                    const value = props.row.original.opening_balance
                    return (
                        <p className="text-center">
                            ₦{parseFloat(value).toLocaleString()}
                        </p>
                    )
                },
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">
                        ACCOUNT PURPOSE
                    </p>
                ),
                accessorKey: 'account_purpose',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.account_purpose}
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

    const allFetching =
        getBanks?.isFetching || addBankPending || updateBankPending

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
                    const data = cloneDeep(bankList || [])
                    data.sort((a: BankList, b: BankList) => {
                        const aVal = a[key as keyof BankList] as number
                        const bVal = b[key as keyof BankList] as number
                        return order === 'desc' ? bVal - aVal : aVal - bVal
                    })
                    setBankData(data)
                } else {
                    setBankData(bankList || [])
                }
            } else if (query) {
                return
            } else {
                const data = paginate(
                    bankList || [],
                    pageSize || 20,
                    pageIndex || 1,
                )
                setBankData(data)
            }
        }
    }, [
        bankList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
        bankData,
    ])

    return (
        <>
            <DataTable<BankList>
                withBorders
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10"
                columns={columns}
                data={bankData}
                noData={!allFetching && bankData?.length === 0}
                loading={allFetching}
                pagingData={{
                    total: bankList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
                // onCheckBoxChange={handleRowSelect}
            />
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteBankPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Bank"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this bank? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default BankListTable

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
