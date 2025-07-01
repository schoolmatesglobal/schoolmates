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
import { SubjectList } from '../util/constant'
import { useSubjects } from '../util/useSubjects'
import { ConfirmDialog } from '@/components/shared'

const SubjectListTable = () => {
    const navigate = useNavigate()
    const {
        getSubjects,
        postSubject: { isPending: postSubjectPending },
        updateSubject: { isPending: updateSubjectPending },
        tableData,
        setTableData,
        filterValue,
        deleteSubject,
    } = useSubjects()
    const subjects = getSubjects.data
    const subjectList = subjects?.subjectList
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [subjectData, setSubjectData] = useState<SubjectList[] | undefined>(
        [],
    )
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const handleDelete = (subject: any) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(subject.id)
    }
    const handleEdit = (subject: any) => {
        navigate(`/school/academic-setup/subjects/${subject.id}`)
    }
    const handleConfirmDelete = () => {
        deleteSubject.mutate(toDeleteId, {
            onSuccess: () => {
                getSubjects.refetch()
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
    const columns: ColumnDef<SubjectList>[] = useMemo(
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
                    <p className="text-black font-bold text-center">SUBJECT</p>
                ),
                accessorKey: 'subject',
                enableSorting: false,
                minSize: 300,
                cell: (props) => (
                    <p className="text-center">{props.row.original.subject}</p>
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
        getSubjects.isFetching || postSubjectPending || updateSubjectPending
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
                    const data = cloneDeep(subjectList)
                    data?.sort(sortBy(key, order === 'desc'))
                    setSubjectData(data as SubjectList[])
                } else {
                    setSubjectData(subjectList as SubjectList[])
                }
            } else if (query) {
                const filteredData = wildCardSearch(
                    subjectData ?? [],
                    query,
                    filterValue?.value as string,
                )
                setSubjectData(filteredData as SubjectList[])
            } else {
                const data = paginate(
                    subjectList as SubjectList[],
                    pageSize as number,
                    pageIndex as number,
                )
                setSubjectData(data)
            }
        }
    }, [
        subjectList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
    ])

    console.log({
        subjects,
    })
    return (
        <>
            <DataTable
                withBorders
                hasPagination={true}
                pageSizes={[ 10, 20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={subjectData}
                noData={!getSubjects.isFetching && subjectData?.length === 0}
                loading={allFetching}
                pagingData={{
                    total: subjectList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
                
            />
            <ConfirmDialog
                confirmButtonProps={{ loading: deleteSubject.isPending }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Subject"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    Are you sure you want to delete this subject? This action
                    can&apos;t be undone.
                </p>
            </ConfirmDialog>
        </>
    )
}

export default SubjectListTable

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
