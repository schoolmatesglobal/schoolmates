// Copy of PreschoolSubjectListTable, adapted for assign-preschool-subjects
import DataTable, {
    ColumnDef,
    OnSortParam,
} from '@/components/shared/DataTable'
import { useSubjects } from '../util/useSubjects'
import { useEffect, useMemo, useRef, useState } from 'react'
import cloneDeep from 'lodash/cloneDeep'
import paginate from '@/utils/paginate'
import sortBy from '@/utils/sortBy'
import wildCardSearch from '@/utils/wildCardSearch'
import { useAtomValue } from 'jotai'
import { assignPreschoolSubjectsTagValuesAtom } from '../util/subjectStore'
import { OptionType } from '@/@types/common'

type AssignPreschoolSubjectListTableProps = {
    selectedSubjects: string[]
    setSelectedSubjects: (subjects: string[]) => void
}

const AssignPreschoolSubjectListTable = ({
    selectedSubjects,
    setSelectedSubjects,
}: AssignPreschoolSubjectListTableProps) => {
    const {
        getPreschoolSubjects: {
            data: preschoolSubjects,
            isFetching: getPreschoolSubjectsPending,
        },
        getPreschoolSubjectsByClass: {
            data: preschoolSubjectsByClass,
            isFetching: getPreschoolSubjectsByClass,
        },
        // postPreschoolSubjectByClass: {
        //    mutate:  postPreschoolSubjectByClass,
        //    isPending: postPreschoolSubjectByClassPending
        // },
        getPreschools: { isFetching: preschoolsFetching },
        tableData,
        setTableData,
        filterValue,
    } = useSubjects()
    const tagValues = useAtomValue(assignPreschoolSubjectsTagValuesAtom)
    const preschoolSubjectList = preschoolSubjects as
        | Record<string, string | number>[]
        | undefined
    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [subjectData, setSubjectData] = useState<
        Record<string, string | number>[]
    >([])

    // DataTable selection handlers
    // Remove unused old handlers
    // const handleRowSelect = ...
    // const handleAllRowSelect = ...

    const columns: ColumnDef<Record<string, string | number>>[] = useMemo(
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
                        {props.row.original['new_id']}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">TOPIC</p>
                ),
                accessorKey: 'topic',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original['topic'] || '-'}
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
                    <p className="text-center">
                        {props.row.original['subject']}
                    </p>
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
                        {props.row.original['category'] || '-'}
                    </p>
                ),
            },
            {
                header: () => (
                    <p className="text-black font-bold text-center">CLASS</p>
                ),
                accessorKey: 'class',
                enableSorting: false,
                minSize: 200,
                cell: (props) => (
                    <p className="text-center">
                        {props.row.original['class'] || '-'}
                    </p>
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

    const handleSort = (sort: OnSortParam) => {
        const newTableData = cloneDeep(tableData)
        newTableData.sort = sort
        setTableData(newTableData)
    }
    const allFetching =
        getPreschoolSubjectsPending ||
        getPreschoolSubjectsByClass ||
        preschoolsFetching
    useEffect(() => {
        if (!isMounted.current) {
            isMounted.current = true
            setTableData({
                pageIndex: 1,
                pageSize: 500,
                query: '',
                sort: { order: '', key: '' },
            })
        }
    }, [])
    useEffect(() => {
        if (isMounted.current) {
            let data: Record<string, string | number>[] = []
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
            data = (data || []).filter(
                (row): row is Record<string, string | number> =>
                    typeof row === 'object' &&
                    typeof row.new_id === 'number' &&
                    typeof row.id === 'string' &&
                    typeof row.subject === 'string' &&
                    typeof row.category === 'string',
            )
            if (sort?.key && sort?.order) {
                const key = sort?.key
                const order = sort?.order
                if (key === 'new_id') {
                    ;(data as Record<string, string | number>[]).sort(
                        sortBy(key, order === 'desc') as (
                            a: Record<string, string | number>,
                            b: Record<string, string | number>,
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
                    ) as Record<string, string | number>[]
                ).filter(
                    (row): row is Record<string, string | number> =>
                        typeof row === 'object' &&
                        typeof row.new_id === 'number' &&
                        typeof row.id === 'string' &&
                        typeof row.subject === 'string' &&
                        typeof row.category === 'string',
                )
                setSubjectData(filteredData)
            } else {
                const paged = (
                    paginate(
                        data ?? [],
                        pageSize as number,
                        pageIndex as number,
                    ) as Record<string, string | number>[]
                ).filter(
                    (row): row is Record<string, string | number> =>
                        typeof row === 'object' &&
                        typeof row.new_id === 'number' &&
                        typeof row.id === 'string' &&
                        typeof row.subject === 'string' &&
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

    // Before rendering DataTable, map subjectData to ensure class is a string
    const tableDataSafe = subjectData.map((row) => ({
        ...row,
        class:
            typeof row.class === 'object' && row.class !== null
                ? ((row.class as OptionType).label ?? '')
                : (row.class ?? ''),
    }))

    // --- Selection logic fix ---
    // Track all visible row subjects for select all
    const visibleRowSubjects = tableDataSafe.map(
        (row) => row['topic'] as string,
    )
    // Select all: if all visible rows are selected, header checkbox is checked
    const allSelected =
        visibleRowSubjects.length > 0 &&
        visibleRowSubjects.every((subject) =>
            (selectedSubjects ?? []).includes(subject),
        )
    // Indeterminate: if some but not all visible rows are selected
    // const someSelected =
    //     visibleRowSubjects.some((subject) => (selectedSubjects ?? []).includes(subject)) &&
    //     !allSelected

    // Updated handlers for DataTable
    const handleRowSelectFixed = (
        checked: boolean,
        row: Record<string, string | number>,
    ) => {
        const subjectName = row['topic'] as string
        if (checked) {
            if (!(selectedSubjects ?? []).includes(subjectName)) {
                setSelectedSubjects([...(selectedSubjects ?? []), subjectName])
            }
        } else {
            setSelectedSubjects(
                (selectedSubjects ?? []).filter((id) => id !== subjectName),
            )
        }
    }
    const handleAllRowSelectFixed = (checked: boolean) => {
        if (checked) {
            setSelectedSubjects(visibleRowSubjects)
        } else {
            setSelectedSubjects(
                (selectedSubjects ?? []).filter(
                    (subject) => !visibleRowSubjects.includes(subject),
                ),
            )
        }
    }

    useEffect(() => {
        if (
            Array.isArray(preschoolSubjectsByClass) &&
            preschoolSubjectsByClass.length > 0
        ) {
            // Remap to extract the subject identifier (e.g., topic)
            const preselected = preschoolSubjectsByClass.map((ps) => ps.topic)
            setSelectedSubjects(preselected)
        }
        // Only run when preschoolSubjectsByClass changes
    }, [preschoolSubjectsByClass])

    console.log({
        tableDataSafe,
        subjectData,
        preschoolSubjects,
        tableData,
    })

    return (
        <>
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
                <DataTable
                    key={tagValues?.class?.value || 'assign-pre-table'}
                    selectable
                    withBorders
                    hasPagination={false}
                    pageSizes={[20, 50, 100, 200]}
                    headerClassName="bg-black/10"
                    columns={columns}
                    data={tableDataSafe}
                    noData={!allFetching && tableDataSafe?.length === 0}
                    loading={allFetching}
                    pagingData={{
                        total: tableDataSafe?.length as number,
                        pageIndex: tableData?.pageIndex as number,
                        pageSize: tableData?.pageSize as number,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    // Use only supported selection props
                    onIndeterminateCheckBoxChange={() =>
                        handleAllRowSelectFixed(!allSelected)
                    }
                    onCheckBoxChange={handleRowSelectFixed}
                    checkboxChecked={(row: Record<string, string | number>) =>
                        (selectedSubjects ?? []).includes(
                            row['topic'] as string,
                        )
                    }
                />
            )}
        </>
    )
}

export default AssignPreschoolSubjectListTable
