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
import wildCardSearch from '@/utils/wildCardSearch'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { GradeList } from '../util/constant'
import { useResultGrading } from '../util/useResultGrading'
import { toastUtil } from '@/utils/toastUtil'

const GradeListTable = () => {
    const navigate = useNavigate()

    const {
        getScoreGrading: {
            data: grade,
            isFetching: fetchingGradeList,
            refetch: refetchGradeList,
        },
        deleteGrading: {
            mutate: mutateDeleteGrading,
            isPending: deleteGradingPending,
        },
        postGrading: { isPending: postGradingPending },
        updateGrading: { isPending: updateGradingPending },
        tableData,
        setTableData,
        filterValue,
    } = useResultGrading()

    const gradeList = grade?.gradeList

    const { pageIndex, pageSize, sort, query } = tableData

    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)
    // const [mounted, setMounted] = useState(false)

    const isMounted = useRef(false)

    const [gradeData, setGradeData] = useState<GradeList[] | undefined>([])

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
    }

    const handleDelete = (grade: any) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(grade.id)
    }
    const handleEdit = (grade: any) => {
        navigate(`/school/academic-setup/grading-settings/${grade.id}`)
    }

    const handleConfirmDelete = () => {
        mutateDeleteGrading(toDeleteId, {
            onSuccess: () => {
                refetchGradeList()
                toastUtil(
                    `Result Grade Deleted`,
                    `Result grade have been deleted successfully`,
                    'success',
                )
                setRefreshKey((prev) => prev + 1)
                // navigate('/school/academic-setup/grading-settings')
            },
            onError: (err) => {
                console.log({ err })
                toastUtil(
                    `Result Grade Not Deleted`,
                    `Result grade deleting failed`,
                    'danger',
                )
            },
        })
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }

    const columns: ColumnDef<GradeList>[] = useMemo(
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
                    <p className="text-black font-bold text-center">FROM</p>
                ),
                accessorKey: 'score_from',
                enableSorting: false,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="text-center">{row.score_from}</p>
                },
            },
            {
                // header: 'TO',
                header: () => (
                    <p className="text-black font-bold text-center">TO</p>
                ),
                accessorKey: 'score_to',
                enableSorting: false,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="text-center">{row.score_to}</p>
                },
            },
            {
                // header: 'GRADE',
                header: () => (
                    <p className="text-black font-bold text-center">GRADE</p>
                ),
                accessorKey: 'grade',
                enableSorting: false,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="text-center">{row.grade}</p>
                },
            },
            {
                // header: 'REMARK',
                header: () => (
                    <p className="text-black font-bold text-center">REMARK</p>
                ),
                accessorKey: 'remark',
                enableSorting: false,
                cell: (props) => {
                    const row = props.row.original
                    return <p className="text-center min-w-[200px]">{row.remark}</p>
                },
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

    const allFetching =
        fetchingGradeList ||
        deleteGradingPending ||
        postGradingPending ||
        updateGradingPending

    console.log({ gradeList, tableData, gradeData })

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
                const key = sort?.key as string
                const order = sort?.order
                if (key === 'new_id') {
                    const data = cloneDeep(gradeList)
                    data?.sort(sortBy(key, order === 'desc'))
                    setGradeData(data as GradeList[])
                } else {
                    setGradeData(gradeList as GradeList[])
                }
            } else if (query) {
                // const key = filterValue?.value
                // Ensure gradeData is an array before passing to wildCardSearch
                const filteredData = wildCardSearch(
                    gradeData ?? [],
                    query,
                    filterValue?.value as string,
                )
                setGradeData(filteredData as GradeList[])
                console.log({ filteredData })
            } else {
                const data = paginate(
                    gradeList as GradeList[],
                    pageSize as number,
                    pageIndex as number,
                )
                setGradeData(data)
            }
        }
    }, [
        gradeList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
        isMounted,
    ])

    console.log({
        isMounted,
        sort,
        filterValue: filterValue?.value,
        query,
        grade,
    })

    return (
        <>
            <DataTable
                key={refreshKey}
                withBorders
                // withOuterBorder
                pageSizes={[20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={gradeData}
                noData={!allFetching && gradeData?.length === 0}
                // skeletonAvatarColumns={[0]}
                // skeletonAvatarProps={{ width: 28, height: 28 }}
                loading={allFetching}
                pagingData={{
                    total: gradeList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
            />
            <ConfirmDialog
                confirmButtonProps={{
                    loading: deleteGradingPending,
                }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Grade"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {' '}
                    Are you sure you want to delete this grade? This action
                    can&apos;t be undo.{' '}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default GradeListTable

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
