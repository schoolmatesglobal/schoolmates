import { ConfirmDialog } from '@/components/shared'
import DataTable, { ColumnDef } from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import paginate from '@/utils/paginate'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useState } from 'react'
import { TbPencil, TbTrash, TbUserCheck, TbUserX } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { CampusList } from '../util/constant'
import { useCampuses } from '../util/useCampuses'

const CampusListTable = () => {
    const navigate = useNavigate()

    const {
        getCampuses: { data, refetch, isLoading: getCampusesLoading },
        postCampus: { isPending: postCampusPending },
        updateCampus: { isPending: updateCampusPending },
        tableData,
        setTableData,
        filterValue,
        deleteCampus,
        toggleCampusStatus,
    } = useCampuses('')

    const campuses = data
    const campusList: CampusList[] = campuses?.campusList || []
    const [isMounted, setIsMounted] = useState(false)
    const [campusData, setCampusData] = useState<CampusList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [enableConfirmationOpen, setEnableConfirmationOpen] = useState(false)
    const [disableConfirmationOpen, setDisableConfirmationOpen] =
        useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [toToggleId, setToToggleId] = useState('')
    const [toToggleAction, setToToggleAction] = useState<'enable' | 'disable'>(
        'enable',
    )
    const handleDelete = (row: CampusList) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }

    const allLoading =
        getCampusesLoading ||
        postCampusPending ||
        updateCampusPending ||
        toggleCampusStatus.isPending

    const handleEdit = (row: CampusList) => {
        navigate(`/school/school-setup/campus/${row.id}`)
    }

    const handleToggleStatus = (row: CampusList) => {
        const isActive = row.status === 'active'
        setToToggleId(row.id)

        if (isActive) {
            setToToggleAction('disable')
            setDisableConfirmationOpen(true)
        } else {
            setToToggleAction('enable')
            setEnableConfirmationOpen(true)
        }
    }

    const handleConfirmDelete = () => {
        deleteCampus.mutate(toDeleteId, {
            onSuccess: () => {
                refetch()
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Campus Deleted',
                    'Campus deleted successfully',
                    'success',
                )
            },
            onError: () => {
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                toastUtil(
                    'Campus Delete Failed',
                    'Failed to delete campus',
                    'danger',
                )
            },
        })
    }

    const handleConfirmToggle = () => {
        const status = toToggleAction === 'disable' ? 'disabled' : 'active'

        toggleCampusStatus.mutate(
            { id: toToggleId, status },
            {
                onSuccess: () => {
                    refetch()
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Campus Status Updated',
                        `${toToggleAction === 'disable' ? 'Disabled' : 'Enabled'} successfully`,
                        'success',
                    )
                },
                onError: (error) => {
                    console.error('Error toggling campus status:', error)
                    setEnableConfirmationOpen(false)
                    setDisableConfirmationOpen(false)
                    setToToggleId('')
                    setToToggleAction('enable')
                    toastUtil(
                        'Campus Status Update Failed',
                        'Failed to update campus status',
                        'danger',
                    )
                },
            },
        )
    }

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const handleCancelToggle = () => {
        setEnableConfirmationOpen(false)
        setDisableConfirmationOpen(false)
        setToToggleId('')
        setToToggleAction('enable')
    }

    const columns: ColumnDef<CampusList>[] = useMemo(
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
                    <p className="text-black font-bold text-center min-w-[250px]">
                        NAME
                    </p>
                ),
                accessorKey: 'name',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[150px]">
                        {toSentenceCase(props.row.original.name) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">EMAIL</p>
                ),
                accessorKey: 'email',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.email || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">STATUS</p>
                ),
                accessorKey: 'status',
                enableSorting: false,
                cell: (props) => (
                    <div className="flex justify-center">
                        <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                                props.row.original.status === 'active'
                                    ? 'bg-green-100 text-green-800'
                                    : props.row.original.status === 'disabled'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-gray-100 text-gray-800'
                            }`}
                        >
                            {toSentenceCase(props.row.original.status) ||
                                'Unknown'}
                        </span>
                    </div>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">ADDRESS</p>
                ),
                accessorKey: 'address',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center min-w-[200px] line-clamp-2">
                        {toSentenceCase(props.row.original.address) || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">
                        PHONE NO.
                    </p>
                ),
                accessorKey: 'phoneno',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.phoneno || 'N/A'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">STATE</p>
                ),
                accessorKey: 'state',
                enableSorting: false,
                cell: (props) => (
                    <p className="text-center">
                        {toSentenceCase(props.row.original.state) || 'N/A'}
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
                        campusStatus={props.row.original.status}
                        onEdit={() => handleEdit(props.row.original)}
                        onDelete={() => handleDelete(props.row.original)}
                        onToggleStatus={() =>
                            handleToggleStatus(props.row.original)
                        }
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
        newTableData.pageSize = Number(value)
        handleSetTableData(newTableData)
    }

    const handleSort = (
        sort: { order: '' | 'asc' | 'desc'; key: string | number } | undefined,
    ) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort || { order: '', key: '' }
        handleSetTableData(newTableData)
    }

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
            refetch()
        }
    }, [isMounted, setTableData, refetch])

    useEffect(() => {
        if (isMounted && campusList) {
            const processedData = cloneDeep(campusList)

            // Apply sorting if sort is specified
            if (tableData.sort?.key && tableData.sort?.order) {
                const key = tableData.sort.key
                const order = tableData.sort.order
                if (key === 'new_id') {
                    processedData.sort((a, b) => {
                        const aValue = a.new_id
                        const bValue = b.new_id
                        if (order === 'desc') {
                            return bValue - aValue
                        }
                        return aValue - bValue
                    })
                }
            }

            // Apply pagination
            const paginatedData = paginate(
                processedData,
                tableData.pageSize ?? 20,
                tableData.pageIndex ?? 1,
            ) as CampusList[]
            setCampusData(paginatedData)
        }
    }, [
        campusList,
        tableData.sort?.key,
        tableData.sort?.order,
        tableData.query,
        tableData.pageIndex,
        tableData.pageSize,
        filterValue?.value,
        isMounted,
    ])

    return (
        <>
            <div className="relative w-full mt-[0px]">
                <DataTable<CampusList>
                    withBorders
                    hasPagination={true}
                    pageSizes={[20, 50]}
                    headerClassName="bg-black/10"
                    columns={columns}
                    data={campusData}
                    noData={!allLoading && campusData?.length === 0}
                    loading={allLoading || !isMounted}
                    pagingData={{
                        total: campusList?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                />
            </div>

            <ConfirmDialog
                confirmButtonProps={{ loading: deleteCampus.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Campus"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {`Are you sure you want to delete this campus? This action
                    can't be undone.`}
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: toggleCampusStatus.isPending }}
                isOpen={disableConfirmationOpen}
                type="warning"
                title="Disable Campus"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to disable this campus? It will not be
                    available until re-enabled.
                </p>
            </ConfirmDialog>

            <ConfirmDialog
                confirmButtonProps={{ loading: toggleCampusStatus.isPending }}
                isOpen={enableConfirmationOpen}
                type="success"
                title="Enable Campus"
                onClose={handleCancelToggle}
                onRequestClose={handleCancelToggle}
                onCancel={handleCancelToggle}
                onConfirm={handleConfirmToggle}
            >
                <p>
                    Are you sure you want to enable this campus? It will become
                    available for use.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default CampusListTable

const ActionColumn = ({
    campusStatus,
    onEdit,
    onDelete,
    onToggleStatus,
}: {
    campusStatus: string
    onEdit: () => void
    onDelete: () => void
    onToggleStatus: () => void
}) => {
    const isActive = campusStatus === 'active'

    return (
        <div className="flex items-center justify-end gap-5">
            <Tooltip title={isActive ? 'Disable' : 'Enable'}>
                <div
                    className={`text-xl cursor-pointer select-none font-semibold ${
                        isActive ? 'text-red-500' : 'text-green-500'
                    }`}
                    role="button"
                    onClick={onToggleStatus}
                >
                    {isActive ? <TbUserX /> : <TbUserCheck />}
                </div>
            </Tooltip>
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
