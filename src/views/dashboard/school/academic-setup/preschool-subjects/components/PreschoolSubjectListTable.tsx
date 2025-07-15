import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import { Button, Tooltip } from '@/components/ui'
import { TbPencil, TbTrash, TbPlus } from 'react-icons/tb'
import { useSubjects } from '../util/useSubjects'
import { ConfirmDialog } from '@/components/shared'
import { useEffect, useMemo, useRef, useState } from 'react'
import cloneDeep from 'lodash/cloneDeep'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import wildCardSearch from '@/utils/wildCardSearch'
import { useAtomValue } from 'jotai'
import { preschoolSubjectsTagValuesAtom } from '../util/subjectStore'
import PreschoolSubjectModal from './PreschoolSubjectModal'
import { toastUtil } from '@/utils/toastUtil'

export type PreschoolSubjectRow = {
    new_id: number
    id: string
    id2: number
    name: string
    category: string
    [key: string]: string | number
}

const PreschoolSubjectListTable = () => {
    const {
        getPreschoolSubjects: {
            data: preschoolSubjects,
            isFetching: getPreschoolSubjectsPending,
            refetch,
            // refetch,
        },
        postSubject: { mutate: postSubject, isPending: postSubjectPending },
        // updateSubject,
        updateSubject: {
            mutate: updateSubject,
            isPending: updateSubjectPending,
        },
        tableData,
        setTableData,
        filterValue,
        deleteSubject,
    } = useSubjects()
    const tagValues = useAtomValue(preschoolSubjectsTagValuesAtom)
    const preschoolSubjectList = preschoolSubjects as
        | PreschoolSubjectRow[]
        | undefined
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [subjectData, setSubjectData] = useState<PreschoolSubjectRow[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [editModalOpen, setEditModalOpen] = useState(false)
    const [editInitialValues, setEditInitialValues] = useState<{
        id2: number
        name: string
        category: string
        topics: string[]
    } | null>(null)
    // New state for create modal
    const [createModalOpen, setCreateModalOpen] = useState(false)

    const handleDelete = (row: PreschoolSubjectRow) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(row.id)
    }
    const handleEdit = (row: PreschoolSubjectRow) => {
        setEditInitialValues({
            id2: row.id2 as number,
            name: row.name,
            category: row.category,
            topics: Array.isArray(row.topic)
                ? (row.topic as (string | { name: string })[]).map((t) =>
                      typeof t === 'string' ? t : t.name,
                  )
                : [],
        })
        setEditModalOpen(true)
    }
    const handleEditSubmit = (data: {
        name: string
        category: string
        topics: string[]
    }) => {
        if (!editInitialValues) return
        updateSubject(
            {
                id: editInitialValues.id2,
                name: data.name,
                category: data.category,
                topics: data.topics,
            },
            {
                onSuccess: () => {
                    toastUtil(
                        'Preschool Subject Updated',
                        'Preschool subject updated successfully',
                        'success',
                    )
                    // getPreschoolSubjects
                    setEditModalOpen(false)
                    refetch()
                },
                onError: () => {
                    toastUtil(
                        'Preschool Subject Not Updated',
                        'Preschool subject update failed',
                        'danger',
                    )
                },
            },
        )
    }
    // New: handle create
    const handleCreateSubmit = (data: {
        name: string
        category: string
        topics: string[]
    }) => {
        postSubject(
            {
                name: data.name,
                category: data.category,
                topics: data.topics,
            },
            {
                onSuccess: () => {
                    toastUtil(
                        'Preschool Subject Created',
                        'Preschool subject created successfully',
                        'success',
                    )
                    setCreateModalOpen(false)
                    refetch()
                },
                onError: () => {
                    toastUtil(
                        'Preschool Subject Not Created',
                        'Preschool subject creation failed',
                        'danger',
                    )
                },
            },
        )
    }
    const handleConfirmDelete = () => {
        deleteSubject.mutate(toDeleteId, {
            onSuccess: () => {
                toastUtil(
                    'Preschool Subject Deleted',
                    'Preschool subject deleted successfully',
                    'success',
                )
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
                refetch()
            },
            onError: () => {
                toastUtil(
                    'Preschool Subject Not Deleted',
                    'Preschool subject deletion failed',
                    'danger',
                )
                setDeleteConfirmationOpen(false)
                setToDeleteId('')
            },
        })
    }
    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
        setToDeleteId('')
    }
    const columns: ColumnDef<PreschoolSubjectRow>[] = useMemo(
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
                        SUBJECT NAME
                    </p>
                ),
                accessorKey: 'name',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">{props.row.original.name}</p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">CATEGORY</p>
                ),
                accessorKey: 'category',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original.category || '-'}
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

    const handlePaginationChange = (page: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = page
        setTableData(newTableData)
    }

    const handleSelectChange = (value: number) => {
        const newTableData = cloneDeep(tableData)
        newTableData.pageIndex = 1
        newTableData.pageSize = Number(value)
        setTableData(newTableData)
    }

    const handleRowSelect = () => {
        // No-op
    }

    const handleAllRowSelect = () => {
        // No-op
    }
    const handleSort = (sort: OnSortParam) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        setTableData(newTableData)
    }
    const allFetching =
        postSubjectPending ||
        updateSubjectPending ||
        getPreschoolSubjectsPending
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
            let data: PreschoolSubjectRow[] = []
            if (
                tagValues?.class &&
                tagValues?.period &&
                tagValues?.term &&
                tagValues?.session &&
                Array.isArray(preschoolSubjectList) &&
                preschoolSubjectList.length > 0
            ) {
                data = cloneDeep(preschoolSubjectList)
            }
            // Filter to only valid PreschoolSubjectRow objects
            data = (data || []).filter(
                (row): row is PreschoolSubjectRow =>
                    typeof row === 'object' &&
                    typeof row.new_id === 'number' &&
                    typeof row.id === 'string' &&
                    typeof row.name === 'string' &&
                    typeof row.category === 'string',
            )
            if (sort?.key && sort?.order) {
                const key = sort?.key
                const order = sort?.order
                if (key === 'new_id') {
                    ;(data as PreschoolSubjectRow[]).sort(
                        sortBy(key, order === 'desc') as (
                            a: PreschoolSubjectRow,
                            b: PreschoolSubjectRow,
                        ) => number,
                    )
                    setSubjectData(data)
                } else {
                    setSubjectData(data)
                }
            } else if (query) {
                const filteredData = (
                    wildCardSearch(
                        data ?? [],
                        query,
                        filterValue?.value as string | undefined,
                    ) as PreschoolSubjectRow[]
                ).filter(
                    (row): row is PreschoolSubjectRow =>
                        typeof row === 'object' &&
                        typeof row.new_id === 'number' &&
                        typeof row.id === 'string' &&
                        typeof row.name === 'string' &&
                        typeof row.category === 'string',
                )
                setSubjectData(filteredData)
            } else {
                const paged = (
                    paginate(
                        data ?? [],
                        pageSize as number,
                        pageIndex as number,
                    ) as PreschoolSubjectRow[]
                ).filter(
                    (row): row is PreschoolSubjectRow =>
                        typeof row === 'object' &&
                        typeof row.new_id === 'number' &&
                        typeof row.id === 'string' &&
                        typeof row.name === 'string' &&
                        typeof row.category === 'string',
                )
                setSubjectData(paged)
            }
        }
    }, [
        preschoolSubjectList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value as string | undefined,
        tagValues?.class,
        tagValues?.period,
        tagValues?.term,
        tagValues?.session,
    ])

    const isLoading =
        getPreschoolSubjectsPending ||
        postSubjectPending ||
        updateSubjectPending

    console.log({
        editInitialValues,
        toDeleteId,
        isLoading,
        preschoolSubjects,
        tagValues,
    })

    return (
        <>
            {/* Create Button */}
            <div className="flex justify-end mb-4">
                {/* <button
                    type="button"
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
                    onClick={() => setCreateModalOpen(true)}
                >
                    <TbPlus className="text-xl" /> Create
                </button> */}
                <Button
                    variant="solid"
                    icon={<TbPlus className="text-xl" />}
                    // onClick={() => refetch()}
                    onClick={() => setCreateModalOpen(true)}
                >
                    Create
                </Button>
            </div>
            {tagValues?.class &&
            tagValues?.period &&
            tagValues?.term &&
            tagValues?.session &&
            !getPreschoolSubjectsPending &&
            subjectData.length === 0 ? (
                <div className="w-full flex min-h-[30vh] my-auto justify-center items-center">
                    <p className="text-lg text-gray-500 font-semibold">
                        No subject(s) created
                    </p>
                </div>
            ) : (
                <DataTable<PreschoolSubjectRow>
                    withBorders
                    hasPagination={true}
                    pageSizes={[10, 20, 50]}
                    headerClassName="bg-black/10"
                    columns={columns}
                    data={subjectData}
                    noData={!allFetching && subjectData?.length === 0}
                    loading={allFetching}
                    pagingData={{
                        total: subjectData?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    onCheckBoxChange={handleRowSelect}
                    onIndeterminateCheckBoxChange={handleAllRowSelect}
                />
            )}
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteSubject.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Preschool Subject"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <div className="flex flex-col items-center">
                    <p className="text-[16px] mb-4 px-[5px] mt-2 text-start">
                        Are you sure you want to delete this preschool subject?
                        This action can&apos;t be undone.
                    </p>
                </div>
            </ConfirmDialog>
            {/* Edit Modal */}
            <PreschoolSubjectModal
                open={editModalOpen}
                initialValues={
                    editInitialValues
                        ? {
                              name: editInitialValues.name,
                              category: editInitialValues.category,
                              topics: editInitialValues.topics,
                          }
                        : undefined
                }
                mode="edit"
                loading={isLoading}
                onClose={() => setEditModalOpen(false)}
                onEdit={handleEditSubmit}
            />
            {/* Create Modal */}
            <PreschoolSubjectModal
                open={createModalOpen}
                mode="create"
                loading={isLoading}
                onClose={() => setCreateModalOpen(false)}
                onCreate={handleCreateSubmit}
            />
        </>
    )
}

export default PreschoolSubjectListTable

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
