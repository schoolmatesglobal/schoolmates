/* eslint-disable @typescript-eslint/no-explicit-any */
import { TableQueries } from '@/@types/common'
import { ConfirmDialog } from '@/components/shared'
import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useState } from 'react'
import { TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { ECList } from '../util/constant'
import { useExtraCurricular } from '../util/useExtraCurricular'

const ExtraCurricularTable = () => {
    const navigate = useNavigate()

    const {
        getExtraCurricular: {
            data: extraCurricularData,
            isFetching: fetchingExtraCurricular,
            refetch: refetchExtraCurricular,
        },
        postExtraCurricular: { isPending: postECPending },
        deleteExtraCurricular: {
            isPending: deleteECPending,
            mutate: mutateDeleteEC,
        },
        tableData,
        setTableData,
        // filterValue,
    } = useExtraCurricular()

    const eCList = extraCurricularData?.eCList

    const { pageIndex, pageSize, sort, query } = tableData

    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)
    // const [mounted, setMounted] = useState(false)

    const [ECData, setECData] = useState<ECList[] | undefined>([])

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
    }

    const handleDelete = (grade: any) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(grade.id)
    }

    const handleConfirmDelete = () => {
        mutateDeleteEC(toDeleteId, {
            onSuccess: () => {
                refetchExtraCurricular()
                toastUtil(
                    `Activity Deleted`,
                    `Activity have been deleted successfully`,
                    'success',
                )
                setRefreshKey((prev) => prev + 1)
                // navigate('/school/academic-setup/extra-curricular')
            },
            onError: (err) => {
                console.log({ err })
                toastUtil(
                    `Activity Not Deleted`,
                    `Activity deleting failed`,
                    'danger',
                )
            },
        })
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const handleSetTableData = (data: TableQueries) => {
        setTableData(data)
    }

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

    const columns: ColumnDef<ECList>[] = useMemo(
        () => [
            {
                header: () => (
                    <span className="text-black font-bold text-center w-full flex">
                        S/N
                    </span>
                    // <p className="text-black font-bold text-center">S/N</p>
                ),
                accessorKey: 'new_id',
                // enableSorting: false,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="">{row.new_id}</p>
                },
            },
            {
                // header: 'FROM',
                header: () => (
                    <p className="text-black font-bold text-center">NAME</p>
                ),
                accessorKey: 'name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="text-center">{row.name}</p>
                },
            },
            {
                header: () => (
                    <p className="text-black font-bold text-end">ACTION</p>
                ),
                id: 'action',
                cell: (props) => (
                    <ActionColumn
                        // onEdit={() => handleEdit(props.row.original)}
                        onDelete={() => handleDelete(props.row.original)}
                    />
                ),
            },
        ],
        [],
    )

    const allFetching = fetchingExtraCurricular || postECPending

    useEffect(() => {
        // setMounted(true)
        setTableData({
            pageIndex: 1,
            pageSize: 10,
            query: '',
            sort: {
                order: '',
                key: '',
            },
        })
    }, [])

    useEffect(() => {
        if (!eCList) return

        let data = [...eCList]

        // Handle sorting
        if (sort?.key && sort?.order) {
            const key = sort.key as string
            if (key === 'new_id') {
                data.sort(sortBy(key, sort.order === 'desc'))
            }
        }

        // Handle pagination
        data = paginate(data, pageSize as number, pageIndex as number)

        setECData(data)
    }, [eCList, sort?.key, sort?.order, pageIndex, pageSize])

    // useEffect(() => {
    //     if (mounted) {
    //         if (sort?.key && sort?.order) {
    //             const key = sort?.key as string
    //             const order = sort?.order
    //             if (key === 'new_id') {
    //                 const data = cloneDeep(eCList)
    //                 data?.sort(sortBy(key, order === 'desc'))
    //                 setECData(data as ECList[])
    //             } else {
    //                 setECData(eCList as ECList[])
    //             }
    //         }
    //     } else {
    //         const data = paginate(
    //             eCList as ECList[],
    //             pageSize as number,
    //             pageIndex as number,
    //         )
    //         setECData(data)
    //     }
    // }, [eCList, sort?.order, pageIndex, pageSize, filterValue?.value, mounted])

    console.log({
        eCList,
        sort,
        query,
        ECData,
        // mounted,
        pd: paginate(
            eCList as ECList[],
            pageSize as number,
            pageIndex as number,
        ),
    })

    return (
        <>
            <DataTable
                key={refreshKey}
                withBorders
                // withOuterBorder
                pageSizes={[5, 10, 20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={ECData}
                noData={!fetchingExtraCurricular && ECData?.length === 0}
                // skeletonAvatarColumns={[0]}
                // skeletonAvatarProps={{ width: 28, height: 28 }}
                loading={allFetching}
                pagingData={{
                    total: eCList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
            />
            <ConfirmDialog
                confirmButtonProps={{
                    loading: deleteECPending,
                }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Activity"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {' '}
                    Are you sure you want to delete this activity? This action
                    can&apos;t be undo.{' '}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default ExtraCurricularTable

const ActionColumn = ({
    // onEdit,
    onDelete,
}: {
    // onEdit?: () => void
    onDelete: () => void
}) => {
    return (
        <div className="flex items-center justify-end gap-5 ">
            {/* <Tooltip title="Edit">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onEdit}
                >
                    <TbPencil />
                </div>
            </Tooltip> */}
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
