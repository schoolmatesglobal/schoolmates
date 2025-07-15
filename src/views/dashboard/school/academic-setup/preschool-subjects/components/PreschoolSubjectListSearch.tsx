import Input from '@/components/ui/Input'
import useDebounce from '@/utils/hooks/useDebounce'
import { TbSearch } from 'react-icons/tb'
import type { ChangeEvent } from 'react'

type PreschoolSubjectListSearchProps = {
    onInputChange: (value: string) => void
    placeholder?: string | undefined | null
}

const PreschoolSubjectListSearch = (props: PreschoolSubjectListSearchProps) => {
    const { onInputChange, placeholder } = props
    function handleDebounceFn(value: string) {
        onInputChange?.(value)
    }

    const debounceFn = useDebounce(handleDebounceFn, 500)

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        debounceFn(e.target.value)
    }

    return (
        <Input
            placeholder={`Search By ${placeholder}`}
            suffix={<TbSearch className="text-lg" />}
            onChange={handleInputChange}
        />
    )
}

export default PreschoolSubjectListSearch
