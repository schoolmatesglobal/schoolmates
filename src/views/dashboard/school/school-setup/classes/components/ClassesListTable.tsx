import DataTable, {
    ColumnDef,
    // OnSortParam,
    Row,
} from '@/components/shared/DataTable'
import { Button, Dialog, Select, Tooltip } from '@/components/ui'
import { useNavigate } from 'react-router-dom'
import { TbPencil, TbTrash } from 'react-icons/tb'
import { useClasses } from '../util/useClasses'
import { ConfirmDialog } from '@/components/shared'
import { useEffect, useMemo, useRef, useState } from 'react'
import cloneDeep from 'lodash/cloneDeep'
import paginate from '@/utils/paginate'

import wildCardSearch from '@/utils/wildCardSearch'
import { ClassList } from '../util/constant'
import { toastUtil } from '@/utils/toastUtil'
import { FaArrowDownUpAcrossLine } from 'react-icons/fa6'
import { useStudents } from '@/views/dashboard/people/students/students/util/useStudents'

const ClassesListTable = () => {
    const navigate = useNavigate()

    const [currentClass, setCurrentClass] = useState<ClassList | null>(null)
    const [selectedClass, setSelectedClass] = useState('')

    // const cls = selectedClass?.class_name || ''

    const {
        getClasses,
        postClass: { isPending: postClassPending },
        updateClass: { isPending: updateClassPending },
        tableData,
        setTableData,
        filterValue,
        deleteClass,
        getStudentByClassName: {
            data: getStudentByClassNameData,
            refetch: getStudentByClassNameRefetch,
            // isLoading: getStudentByClassNameLoading,
        },
        promoteClass: {
            mutate: promoteStudents,
            isPending: promoteStudentsPending,
        },
    } = useClasses(currentClass?.class_name)

    const {
        getStudents: { refetch: getStudentsRefetch },
    } = useStudents('')

    const studentList = getStudentByClassNameData?.studentList || []

    const studentIds = studentList?.map((st) => {
        return st?.id
    })

    const classes = getClasses.data
    const classList = classes?.classList

    const classOptions =
        classList?.map((c) => ({
            value: c.id,
            label: c?.class_name,
        })) || []

    const { pageIndex, pageSize, sort, query } = tableData
    const isMounted = useRef(false)
    const [classData, setClassData] = useState<ClassList[]>([])
    const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false)
    const [moveConfirmationOpen, setMoveConfirmationOpen] = useState(false)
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

    const handleCancel2 = () => {
        setMoveConfirmationOpen(false)
        setToDeleteId('')
    }

    const handleMove = (row) => {
        setMoveConfirmationOpen(true)
        setCurrentClass(row)
        setToDeleteId(row.id)
        setSelectedClass('')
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
                    <p className="text-black font-bold text-center min-w-[150px]">
                        NAME
                    </p>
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
                    <p className="text-black font-bold text-center min-w-[200px]">
                        CAMPUS
                    </p>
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
                        onMove={() => handleMove(props.row.original)}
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

    const promoteHandle = () => {
        if (studentIds?.length === 0) {
            toastUtil(
                `${currentClass?.class_name} is empty`,
                `There's currently no student in ${currentClass?.class_name}`,
                'warning',
            )
            return
        }
        promoteStudents(
            {
                class: selectedClass,
                students: studentIds,
                // students: [selectedStudent?.id],
            },
            {
                onSuccess: () => {
                    // allRefetch()
                    getStudentByClassNameRefetch()
                    getStudentsRefetch()
                    toastUtil(
                        'All Students Moved',
                        `All Students in ${selectedClass} were moved successfully`,
                        'success',
                    )
                    handleCancel2()
                },
                onError: (error) => {
                    toastUtil(
                        'Error',
                        error.message || 'An error occurred',
                        'danger',
                    )
                },
            },
        )
    }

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
    }, [classList, sort?.order, query, pageIndex, pageSize, filterValue?.value])

    useEffect(() => {
        setCurrentClass(null)
    }, [])

    console.log({
        classData,
        selectedRows,
        studentList,
        selectedClass,
        classList,
        classOptions,
        currentClass,
        studentIds,
    })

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

            <Dialog
                isOpen={moveConfirmationOpen}
                onClose={handleCancel2}
                onRequestClose={handleCancel2}
            >
                <h5 className="mb-[10px] line-clamp-1">{`Move ${studentList?.length || 0} Student${studentList?.length === 1 ? '' : 's'} in ${currentClass?.class_name}`}</h5>
                <div className="pb-[10px] pt-[20px]  border-t">
                    {/* <div className="mb-[10px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            Present Class
                        </p>
                        <Select
                            defaultValue={{
                                value: currentClass?.class_name,
                                label: currentClass?.class_name,
                            }}
                            options={classOptions}
                            placeholder="Select Class"
                            isSearchable={false}
                            size="md"
                            className="min-w-full"
                            isDisabled={true}
                        />
                    </div> */}
                    <div className="mb-[10px]">
                        <p className="text-[13px] md:text-[15px] mb-[10px] px-[5px]">
                            New Class
                        </p>
                        <Select
                            value={classOptions.find(
                                (opt) => opt.value === selectedClass,
                            )}
                            options={classOptions?.filter(
                                (c) => c.label !== selectedClass,
                            )}
                            placeholder="Select Class"
                            isSearchable={false}
                            size="md"
                            className="min-w-full"
                            onChange={(option) =>
                                setSelectedClass(option?.label as string)
                            }
                        />
                    </div>

                    <div className="text-right mt-[30px] ">
                        <Button
                            className="ltr:mr-2 rtl:ml-2"
                            variant="plain"
                            onClick={handleCancel2}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="solid"
                            disabled={promoteStudentsPending || !selectedClass}
                            loading={promoteStudentsPending}
                            onClick={promoteHandle}
                        >
                            Move Student
                        </Button>
                    </div>
                </div>
            </Dialog>
        </>
    )
}

export default ClassesListTable

const ActionColumn = ({
    onEdit,
    onDelete,
    onMove,
}: {
    onEdit: () => void
    onDelete: () => void
    onMove: () => void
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
            <Tooltip title="Move Students">
                <div
                    className={`text-xl cursor-pointer select-none font-semibold`}
                    role="button"
                    onClick={onMove}
                >
                    <FaArrowDownUpAcrossLine />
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
