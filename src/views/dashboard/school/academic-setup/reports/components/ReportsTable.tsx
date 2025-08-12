/* eslint-disable @typescript-eslint/no-explicit-any */
import { TableQueries } from '@/@types/common'
import { ConfirmDialog } from '@/components/shared'
import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import { Tooltip } from '@/components/ui'
import { sortArray, toSentenceCase } from '@/utils/logics'
import paginate from '@/utils/paginate'
import { toastUtil } from '@/utils/toastUtil'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useState } from 'react'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { SkillsList } from '../util/constant'
import { useReports } from '../util/useReports'

const ReportsTable = () => {
    const navigate = useNavigate()

    const {
        getSkills: {
            data: skillData,
            isFetching: fetchingSkills,
            refetch: refetchSkills,
        },
        postSkills: { isPending: postSkillsPending },
        editSkill: { isPending: editSkillPending },
        // postExtraCurricular: { isPending: postECPending },
        deleteSkills: {
            isPending: deleteSkillsPending,
            mutate: mutateDeleteSkills,
        },
        tableData,
        setTableData,
        // filterValue,
    } = useReports()

    const skillsList = skillData?.skillsList

    const { pageIndex, pageSize, sort, query } = tableData

    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [toDeleteId, setToDeleteId] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)
    // const [mounted, setMounted] = useState(false)

    const [skillsData, setSkillsData] = useState<SkillsList[] | undefined>([])

    const handleCancel = () => {
        setDeleteConfirmationOpen(false)
    }

    const handleDelete = (grade: any) => {
        setDeleteConfirmationOpen(true)
        setToDeleteId(grade.id)
    }

    const handleEdit = (grade: any) => {
        navigate(`/school/academic-setup/reports/${grade.id}`)
    }

    const handleConfirmDelete = () => {
        mutateDeleteSkills(toDeleteId, {
            onSuccess: () => {
                refetchSkills()
                toastUtil(
                    `Activity Deleted`,
                    `Activity have been deleted successfully`,
                    'success',
                )
                setRefreshKey((prev) => prev + 1)
                // navigate('/school/academic-setup/reports')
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

    const columns: ColumnDef<SkillsList>[] = useMemo(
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
                    <p className="text-black font-bold text-center">
                        REPORT TYPE
                    </p>
                ),
                accessorKey: 'report_type',
                enableSorting: false,
                minSize: 300,
                cell: (props) => {
                    const row = props.row.original
                    return (
                        <p className="text-center min-w-[200px]">
                            {toSentenceCase(row.report_type)}
                        </p>
                    )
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

    const allFetching = fetchingSkills || postSkillsPending
    editSkillPending || deleteSkillsPending

    useEffect(() => {
        // setMounted(true)
        setTableData({
            pageIndex: 1,
            pageSize: 20,
            query: '',
            sort: {
                order: '',
                key: '',
            },
        })
    }, [])

    useEffect(() => {
        if (!skillsList) return

        let data = [...skillsList]

        // Handle sorting
        if (sort?.key && sort?.order) {
            const key = sort.key as string
            if (key === 'new_id') {
                data = sortArray([...data], key, 'desc', 'number')
            }
        }

        // Handle pagination
        data = paginate(data, pageSize as number, pageIndex as number)

        setSkillsData(data)
    }, [skillsList, sort?.key, sort?.order, pageIndex, pageSize])

    console.log({
        skillsList,
        sort,
        query,
        skillsData,
        // mounted,
        pd: paginate(
            skillsList as SkillsList[],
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
                pageSizes={[20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={skillsData}
                noData={!allFetching && skillsData?.length === 0}
                // skeletonAvatarColumns={[0]}
                // skeletonAvatarProps={{ width: 28, height: 28 }}
                loading={allFetching}
                pagingData={{
                    total: skillsList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
            />
            <ConfirmDialog
                confirmButtonProps={{
                    loading: deleteSkillsPending,
                }}
                isOpen={deleteConfirmationOpen}
                type="danger"
                title="Delete Skill Type"
                onClose={handleCancel}
                onRequestClose={handleCancel}
                onCancel={handleCancel}
                onConfirm={handleConfirmDelete}
            >
                <p>
                    {' '}
                    Are you sure you want to delete this skill type? This action
                    can&apos;t be undo.{' '}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default ReportsTable

const ActionColumn = ({
    onEdit,
    onDelete,
}: {
    onEdit?: () => void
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
