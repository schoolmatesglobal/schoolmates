/* eslint-disable @typescript-eslint/no-explicit-any */
import { TableQueries } from '@/@types/common'
import { ConfirmDialog } from '@/components/shared'
import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import wildCardSearch from '@/utils/wildCardSearch'
import cloneDeep from 'lodash/cloneDeep'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useAssignSubjects } from '../util/useAssignSubjects'
import { toastUtil } from '@/utils/toastUtil'
import { AssignSubjectList } from '../util/constant'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'

const AssignSubjectListTable = ({
    selectedClass,
    triggerAssign,
    selectedSubjects,
    setSelectedSubjects,
    assignDialogOpen,
    setAssignDialogOpen,
}) => {
    const {
        getSubjects,
        tableData,
        setTableData,
        filterValue,
        assignSubjectsToClass,
        getAssignedSubjects,
    } = useAssignSubjects()
    const subjects = getSubjects.data
    const subjectList = subjects?.subjectList
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [subjectData, setSubjectData] = useState<AssignSubjectList[]>([])
    // const [assignDialogOpen, setAssignDialogOpen] = useState(false)
    const [assignLoading, setAssignLoading] = useState(false)

    // Use the getAssignedSubjects query from the hook
    const {
        data: assignedSubjectsData,
        refetch: refetchAssignedSubjects,
        isFetching: isFetchingAssignedSubjects,
        error: assignedSubjectsError,
    } = getAssignedSubjects(selectedClass)

    useAutoSignOutOn401([
        assignedSubjectsError,
        // getAssignedSubjects.error,
    ])

    // Pre-select assigned subjects when class changes
    useEffect(() => {
        if (
            assignedSubjectsData &&
            Array.isArray(assignedSubjectsData.assignedSubjectNames)
        ) {
            setSelectedSubjects(assignedSubjectsData.assignedSubjectNames)
        } else {
            setSelectedSubjects([])
        }
    }, [assignedSubjectsData, setSelectedSubjects, selectedClass])

    // Assign handler
    const handleConfirmAssign = async () => {
        try {
            setAssignLoading(true)
            assignSubjectsToClass.mutate(
                {
                    class_id: selectedClass,
                    
                    subjects: selectedSubjects.map((name) => ({ name })),
                },
                {
                    onSuccess: () => {
                        toastUtil(
                            'Success',
                            'Subjects assigned successfully',
                            'success',
                        )
                        refetchAssignedSubjects()
                        setAssignLoading(false)
                        setAssignDialogOpen(false)
                    },
                    onError: () => {
                        toastUtil(
                            'Error',
                            'Failed to assign subjects',
                            'danger',
                        )
                        setAssignLoading(false)
                    },
                },
            )

            // console.log({
            //     class_id: selectedClass,
            //     subjects: selectedSubjects.map((name) => ({ name })),
            // })
        } catch (error) {
            console.log(error)
        }
    }

    // DataTable selection handlers
    const handleRowSelect = (checked: boolean, row: any) => {
        if (checked) {
            setSelectedSubjects((prevData) => {
                if (!prevData.includes(row.subject)) {
                    return [...prevData, row.subject]
                }
                return prevData
            })
        } else {
            setSelectedSubjects((prevData) =>
                prevData.filter((id) => id !== row.subject),
            )
        }
    }
    const handleAllRowSelect = (checked: boolean, rows: any[]) => {
        if (checked) {
            const originalRows = rows.map((row) => row.original)
            const selectedIds: string[] = []
            originalRows.forEach((row) => {
                selectedIds.push(row.subject)
            })
            setSelectedSubjects(selectedIds)
        } else {
            setSelectedSubjects([])
        }
    }

    const columns: ColumnDef<any>[] = useMemo(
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
                    <p className="text-black font-bold text-center">CLASS</p>
                ),
                accessorKey: 'class_name',
                enableSorting: false,
                cell: () => (
                    <p className="text-center">{getClassName(selectedClass)}</p>
                ),
            },
        ],
        [selectedClass],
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
    const allFetching = getSubjects.isFetching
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
                const key = sort?.key as string
                const order = sort?.order
                if (key === 'new_id') {
                    const data = cloneDeep(subjectList)
                    data?.sort(sortBy(key, order === 'desc'))
                    setSubjectData((data || []) as AssignSubjectList[])
                } else {
                    setSubjectData((subjectList || []) as AssignSubjectList[])
                }
            } else {
                const data = paginate(
                    (subjectList || []) as AssignSubjectList[],
                    pageSize as number,
                    pageIndex as number,
                )
                setSubjectData((data || []) as AssignSubjectList[])
            }
        }
    }, [
        subjectList,
        sort?.order,
        query,
        pageIndex,
        pageSize,
        filterValue?.value,
        selectedClass,
    ])

    // console.log({
    //     selectedClass,
    //     assignedSubjectsData,
    //     selectedSubjects,
    //     ss: selectedSubjects.map((name) => ({ name })),
    // })

    return (
        <>
            <DataTable
                key={selectedClass}
                selectable
                withBorders
                hasPagination={true}
                pageSizes={[20, 50]}
                headerClassName="bg-black/10 "
                columns={columns}
                data={subjectData}
                noData={!getSubjects.isFetching && subjectData?.length === 0}
                loading={allFetching || isFetchingAssignedSubjects}
                pagingData={{
                    total: subjectList?.length as number,
                    pageIndex: tableData?.pageIndex as number,
                    pageSize: tableData?.pageSize as number,
                }}
                onPaginationChange={handlePaginationChange}
                onSelectChange={handleSelectChange}
                onSort={handleSort}
                onIndeterminateCheckBoxChange={handleAllRowSelect}
                onCheckBoxChange={handleRowSelect}
                checkboxChecked={(row) =>
                    selectedSubjects.includes(row.subject)
                }
            />
            <ConfirmDialog
                isOpen={assignDialogOpen}
                type="info"
                title="Assign Subjects"
                confirmButtonProps={{ loading: assignLoading }}
                onClose={() => setAssignDialogOpen(false)}
                onRequestClose={() => setAssignDialogOpen(false)}
                onCancel={() => setAssignDialogOpen(false)}
                onConfirm={handleConfirmAssign}
            >
                <p>
                    Are you sure you want to assign the selected subjects
                    {/* {selectedClass?.toLowerCase()}? */}
                </p>
            </ConfirmDialog>
        </>
    )
}

export default AssignSubjectListTable

function getClassName(classId: string) {
    const { getAssignClasses } = useAssignSubjects()
    const classes = getAssignClasses.data?.classList || []
    return classes.find((c) => c.id === classId)?.class_name || ''
}
