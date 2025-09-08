import DataTable, {
    ColumnDef,
    // OnSortParam,
    Row,
} from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import { useNavigate } from 'react-router-dom'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useClasses } from '../util/useClasses'
import { ConfirmDialog } from '@/components/shared'
import { useEffect, useMemo, useRef, useState } from 'react'
import cloneDeep from 'lodash/cloneDeep'
import paginate from '@/utils/paginate'

import wildCardSearch from '@/utils/wildCardSearch'
import { ClassList } from '../util/constant'

const ClassesListTable = () => {
    const navigate = useNavigate()
    const {
        getClasses,
        postClass: { isPending: postClassPending },
        updateClass: { isPending: updateClassPending },
        tableData,
        setTableData,
        filterValue,
        deleteClass,
    } = useClasses()
    const classes = getClasses.data
    const classList = classes?.classList
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [classData, setClassData] = useState<ClassList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [selectedRows, setSelectedRows] = useState<string[]>([])
    const handleDelete = (row: ClassList) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }
    const handleEdit = (row: ClassList) => {
        navigate(`/school/school-setup/classes/${row.id}`)
    }
    const handleConfirmDelete = () => {
        deleteClass.mutate(toDeleteId, {
            onSuccess: () => {
                getClasses.refetch()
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
    // const columns: ColumnDef<>[] = useMemo(
    const columns: ColumnDef<ClassList>[] = useMemo(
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
                    <p className="text-black font-bold text-center min-w-[150px]">NAME</p>
                ),
                accessorKey: 'class_name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.class_name}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center min-w-[200px]">CAMPUS</p>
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

    const handleRowSelect = (checked: boolean, row: ClassList) => {
        console.log('row', row)
        if (checked) {
            setSelectedRows((prevData) => {
                if (!prevData.includes(row.class_name)) {
                    return [...prevData, ...[row.class_name]]
                }
                return prevData
            })
        } else {
            setSelectedRows((prevData) => {
                if (prevData.includes(row.class_name)) {
                    return prevData.filter((id) => id !== row.class_name)
                }
                return prevData
            })
        }
    }

    const handleAllRowSelect = (checked: boolean, rows: Row<ClassList>[]) => {
        console.log('rows', rows)
        if (checked) {
            const originalRows = rows.map((row) => row.original)
            const selectedIds: string[] = []
            originalRows.forEach((row) => {
                selectedIds.push(row.class_name)
            })
            setSelectedRows(selectedIds)
        } else {
            setSelectedRows([])
        }
    }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        handleSetTableData(newTableData)
    }

    const allFetching =
        getClasses.isFetching || postClassPending || updateClassPending
    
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
                    const data = cloneDeep(classList || [])
                    data.sort((a: ClassList, b: ClassList) => {
                        const aVal = a[key as keyof ClassList] as number
                        const bVal = b[key as keyof ClassList] as number
                        return order === 'desc' ? bVal - aVal : aVal - bVal
                    })
                    setClassData(data)
                } else {
                    setClassData(classList || [])
                }
            } else if (query) {
                const searchableData = (classList || []).map((item) => ({
                    ...item,
                    sub_class: item.sub_class?.join(', ') || '',
                }))
                const filteredData = wildCardSearch(
                    searchableData,
                    query,
                    filterValue?.value || '',
                )
                setClassData(
                    filteredData.map((item) => ({
                        ...item,
                        sub_class:
                            typeof item.sub_class === 'string' && item.sub_class
                                ? item.sub_class.split(', ').filter(Boolean)
                                : undefined,
                    })) as ClassList[],
                )
            } else {
                const data = paginate(
                    classList || [],
                    pageSize || 20,
                    pageIndex || 1,
                )
                setClassData(data)
            }
        }
    }, [
        classList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
        classData,
    ])

    console.log({ classData, selectedRows })
    return (
        <>
            <DataTable<ClassList>
                withBorders
                // selectable
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10"
                columns={columns}
                data={classData}
                noData={!allFetching && classData?.length === 0}
                loading={allFetching}
                pagingData={{
                    total: classList?.length as number,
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
                confirmButtonProps={{ loading: deleteClass.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Class"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this class? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default ClassesListTable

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
