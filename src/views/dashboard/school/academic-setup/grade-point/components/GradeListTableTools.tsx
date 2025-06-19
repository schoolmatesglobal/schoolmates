import { Button, Select } from '@/components/ui'
import cloneDeep from 'lodash/cloneDeep'
import { filterOptions } from '../util/constant'
import { useResultGradePoint } from '../util/useResultGradePoint'
import GradeListSearch from './GradeListSearch'
import { useState } from 'react'
import { OptionType } from '@/@types/common'

const GradeListTableTools = () => {
    const { tableData, setTableData, filterValue, setFilterValue } =
        useResultGradePoint()

    const [searchKey, setSearchKey] = useState(0)

    const handleInputChange = (val: string) => {
        const newTableData = cloneDeep(tableData)
        newTableData.query = val
        newTableData.pageIndex = 1

        if (val.length > 1 || val.length === 0) {
            setTableData(newTableData)
        }
    }

    const handleClear = () => {
        // setSearchValue('')
        handleInputChange('')
        setSearchKey((prev) => prev + 1)
    }

    const handleFilterChange = (selectedOption: OptionType | null) => {
        setFilterValue(selectedOption)
    }

    // console.log({ filterValue })

    return (
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div style={{ minWidth: 130 }} className="md:flex-[1]">
                <Select
                    instanceId="data-table"
                    size="md"
                    menuPlacement="auto"
                    isSearchable={false}
                    value={filterValue}
                    options={filterOptions}
                    onChange={handleFilterChange}
                />
            </div>
            <div className="flex space-x-[10px] items-center md:flex-[3]">
                <GradeListSearch
                    key={searchKey}
                    placeholder={filterValue?.label}
                    onInputChange={handleInputChange}
                />
                <Button onClick={handleClear}>Clear</Button>
            </div>
        </div>
    )
}

export default GradeListTableTools
