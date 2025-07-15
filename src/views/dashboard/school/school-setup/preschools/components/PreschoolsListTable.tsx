import DataTable, { ColumnDef, Row } from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import { useNavigate } from 'react-router-dom'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { usePreschools } from '../util/usePreschools'
import { ConfirmDialog } from '@/components/shared'
import { useEffect, useMemo, useRef, useState } from 'react'
import cloneDeep from 'lodash/cloneDeep'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import wildCardSearch from '@/utils/wildCardSearch'
import { PreschoolList } from '../util/constant'

const PreschoolsListTable = () => {
    const navigate = useNavigate()
    const {
        getPreschools,
        postPreschool: { isPending: postPreschoolPending },
        updatePreschool: { isPending: updatePreschoolPending },
        tableData,
        setTableData,
        filterValue,
        deletePreschool,
    } = usePreschools()
    const preschools = getPreschools.data
    const preschoolList = preschools?.preschoolList
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [preschoolData, setPreschoolData] = useState([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [selectedRows, setSelectedRows] = useState<string[]>([])
    const handleDelete = (row) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }
    const handleEdit = (row) => {
        navigate(`/school/school-setup/preschools/${row.id}`)
    }
    const handleConfirmDelete = () => {
        deletePreschool.mutate(toDeleteId, {
            onSuccess: () => {
                getPreschools.refetch()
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
    const columns: ColumnDef<PreschoolList>[] = useMemo(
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
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        NAME
                    </p>
                ),
                accessorKey: 'name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.name }
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        CAMPUS
                    </p>
                ),
                accessorKey: 'campus',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">{props.row.original.campus}</p>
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
    const handleSetTableData = (data) => setTableData(data)

    const handlePaginationChange = (page) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        handleSetTableData(newTableData)
    }

    const handleSelectChange = (value) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
    }

    const handleRowSelect = (checked: boolean, row: PreschoolList) => {
        if (checked) {
            setSelectedRows((prevData) => {
                if (!prevData.includes(row.name)) {
                    return [...prevData, ...[row.name]]
                }
                return prevData
            })
        } else {
            setSelectedRows((prevData) => {
                if (prevData.includes(row.name)) {
                    return prevData.filter((id) => id !== row.name)
                }
                return prevData
            })
        }
    }

    const handleAllRowSelect = (
        checked: boolean,
        rows: Row<PreschoolList>[],
    ) => {
        if (checked) {
            const originalRows = rows.map((row) => row.original)
            const selectedIds: string[] = []
            originalRows.forEach((row) => {
                selectedIds.push(row.name)
            })
            setSelectedRows(selectedIds)
        } else {
            setSelectedRows([])
        }
    }
    const handleSort = (sort) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }
    const allFetching =
        getPreschools.isFetching ||
        postPreschoolPending ||
        updatePreschoolPending
    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 10,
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
                    const data = cloneDeep(preschoolList)
                    data?.sort(sortBy(key, order === 'desc'))
                    setPreschoolData(data as never[])
                } else {
                    setPreschoolData(preschoolList as never[])
                }
            } else if (query) {
                const filteredData = wildCardSearch(
                    preschoolData ?? [],
                    query,
                    filterValue?.value as string | undefined,
                )
                setPreschoolData(filteredData as never[])
            } else {
                const data = paginate(
                    preschoolList as never[],
                    pageSize as number,
                    pageIndex as number,
                )
                setPreschoolData(data as never[])
            }
        }
    }, [
        preschoolList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value as string | undefined,
    ])

    return (
        <>
            <DataTable<PreschoolList>
                withBorders
                hasPagination={true}
                pageSizes={[10, 20, 50]}
                headerClassName="bg-black/10"
                columns={columns}
                data={preschoolData}
                noData={
                    !getPreschools.isFetching && preschoolData?.length === 0
                }
                loading={allFetching}
                pagingData={{
                    total: preschoolList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
                onCheckBoxChange={handleRowSelect}
                onIndeterminateCheckBoxChange={handleAllRowSelect}
            />
            <ConfirmDialog
                confirmButtonProps={{ loading: deletePreschool.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Preschool"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this preschool? This action can't be undone.`}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default PreschoolsListTable

const ActionColumn = ({ onEdit, onDelete }) => {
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
