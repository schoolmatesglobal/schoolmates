import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import paginate from '@/utils/paginate'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { DepartmentList } from '../util/constant'
import { useDepartments } from '../util/useDepartments'

const DepartmentsListTable = () => {
    const navigate = useNavigate()
    const {
        getDepartments,
        postDepartment: { isPending: postDepartmentPending },
        updateDepartment: { isPending: updateDepartmentPending },
        tableData,
        setTableData,
        filterValue,
        deleteDepartment,
    } = useDepartments()

    const departments = getDepartments.data
    const departmentList: DepartmentList[] = departments?.departmentList || []
    const { pageIndex, pageSize, sort, query } = tableData
    const [isMounted, setIsMounted] = useState(false)
    const [departmentData, setDepartmentData] = useState<DepartmentList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    // const [selectedRows, setSelectedRows] = useState<string[]>([])

    const handleDelete = (row: DepartmentList) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }

    const handleEdit = (row: DepartmentList) => {
        navigate(`/school/school-setup/department/${row.id}`)
    }

    const handleConfirmDelete = () => {
        deleteDepartment.mutate(toDeleteId, {
            onSuccess: () => {
                getDepartments.refetch()
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Department Deleted',
                    'Department deleted successfully',
                    'success',
                )
            },
            onError: () => {
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Department Delete Failed',
                    'Failed to delete department',
                    'danger',
                )
            },
        })
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const columns: ColumnDef<DepartmentList>[] = useMemo(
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
                    <p className="text-black font-bold text-center min-w-[150px]">
                        DEPARTMENT ID
                    </p>
                ),
                accessorKey: 'department_id',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.department_id}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">
                        DEPARTMENT NAME
                    </p>
                ),
                accessorKey: 'department_name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.department_name}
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

    // const handleRowSelect = (checked: boolean, row: DepartmentList) => {
    //     if (checked) {
    //         setSelectedRows((prevData) => {
    //             if (!prevData.includes(row.department_name)) {
    //                 return [...prevData, row.department_name]
    //             }
    //             return prevData
    //         })
    //     } else {
    //         setSelectedRows((prevData) => {
    //             if (prevData.includes(row.department_name)) {
    //                 return prevData.filter((id) => id !== row.department_name)
    //             }
    //             return prevData
    //         })
    //     }
    // }

    // const handleAllRowSelect = (
    //     checked: boolean,
    //     rows: Row<DepartmentList>[],
    // ) => {
    //     if (checked) {
    //         const originalRows = rows.map((row) => row.original)
    //         const selectedIds: string[] = []
    //         originalRows.forEach((row) => {
    //             selectedIds.push(row.department_name)
    //         })
    //         setSelectedRows(selectedIds)
    //     } else {
    //         setSelectedRows([])
    //     }
    // }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort || { order: '', key: '' }
        handleSetTableData(newTableData)
    }

    const allFetching =
        getDepartments.isFetching ||
        postDepartmentPending ||
        updateDepartmentPending

    useEffect(() => {
        if (!isMounted) {
            setIsMounted(true)
            setTableData({
                pageIndex: 1,
                pageSize: 20,
                query: '',
                sort: { order: '', key: '' },
            })
            // Force refetch when component mounts to ensure fresh data
            getDepartments.refetch()
        }
    }, [isMounted, setTableData, getDepartments])

    useEffect(() => {
        if (isMounted && departmentList) {
            if (sort?.key && sort?.order) {
                const key = sort?.key
                const order = sort?.order
                if (key === 'new_id') {
                    const data = cloneDeep(departmentList || [])
                    data.sort((a: DepartmentList, b: DepartmentList) => {
                        const aVal = a[key as keyof DepartmentList] as number
                        const bVal = b[key as keyof DepartmentList] as number
                        return order === 'desc' ? bVal - aVal : aVal - bVal
                    })
                    setDepartmentData(data)
                } else {
                    setDepartmentData(departmentList)
                }
            }  else {
                const data = paginate(
                    departmentList,
                    pageSize || 20,
                    pageIndex || 1,
                )
                setDepartmentData(data as DepartmentList[])
            }
        }
    }, [
        departmentList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
        isMounted,
    ])

    return (
        <>
            <DataTable<DepartmentList>
                withBorders
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10"
                columns={columns}
                data={departmentData}
                noData={!allFetching && departmentData?.length === 0}
                loading={allFetching || !isMounted}
                pagingData={{
                    total: departmentList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
                // onCheckBoxChange={handleRowSelect}
                // onIndeterminateCheckBoxChange={handleAllRowSelect}
            />
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteDepartment.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Department"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this department? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default DepartmentsListTable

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
