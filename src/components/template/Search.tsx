import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import ScrollBar from '@/components/ui/ScrollBar'
import { userRole } from '@/config'
import navigationIcon from '@/configs/navigation-icon.config'
import {
    recommendedSearch,
    recommendedSearch11,
    recommendedSearch2,
    recommendedSearch22,
    recommendedSearch3,
    recommendedSearch33,
    recommendedSearch4,
    recommendedSearch44,
    recommendedSearch5,
    recommendedSearchAccount,
    searchQueryPoolData,
    searchQueryPoolData11,
    searchQueryPoolData2,
    searchQueryPoolData22,
    searchQueryPoolData3,
    searchQueryPoolData33,
    searchQueryPoolData4,
    searchQueryPoolData44,
    searchQueryPoolData5,
    searchQueryPoolDataAccount,
} from '@/mock/data/commonData'
import { useSessionUser } from '@/store/authStore'
import classNames from '@/utils/classNames'
import withHeaderItem from '@/utils/hoc/withHeaderItem'
import { useDesignation } from '@/utils/useDesignation'
import debounce from 'lodash/debounce'
import { useEffect, useRef, useState } from 'react'
import Highlighter from 'react-highlight-words'
import { HiChevronRight, HiOutlineSearch } from 'react-icons/hi'
import { PiMagnifyingGlassDuotone } from 'react-icons/pi'
import { Link } from 'react-router-dom'

export type SearchData = {
    key: string
    path: string
    title: string
    icon: string
    category: string
    categoryTitle: string
}

export type SearchResult = {
    title?: string
    data?: SearchData[]
}

const ListItem = (props: {
    icon: string
    label: string
    url: string
    isLast?: boolean
    keyWord: string
    onNavigate: () => void
}) => {
    const { icon, label, url = '', keyWord, onNavigate } = props

    return (
        <Link to={url} onClick={onNavigate}>
            <div
                className={classNames(
                    'flex items-center justify-between rounded-xl p-3 cursor-pointer user-select',
                    'hover:bg-gray-100 dark:hover:bg-gray-700',
                )}
            >
                <div className="flex items-center gap-2">
                    <div
                        className={classNames(
                            'rounded-lg border-2 border-gray-200 shadow-sm text-xl group-hover:shadow h-10 w-10 flex items-center justify-center bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100',
                        )}
                    >
                        {icon && navigationIcon[icon]}
                    </div>
                    <div className="text-gray-900 dark:text-gray-300">
                        <Highlighter
                            autoEscape
                            highlightClassName={classNames(
                                'text-primary',
                                'underline bg-transparent font-semibold dark:text-white',
                            )}
                            searchWords={[keyWord]}
                            textToHighlight={label}
                        />
                    </div>
                </div>
                <HiChevronRight className="text-lg" />
            </div>
        </Link>
    )
}

const _Search = ({ className }: { className?: string }) => {
    const [searchDialogOpen, setSearchDialogOpen] = useState(false)

    const { isPreSchool } = useDesignation()

    const user = useSessionUser((state) => state.user)

    const rs = () => {
        const role = userRole(user?.designation_id)
        
        if (role === 'admin') {
            return isPreSchool ? recommendedSearch11 : recommendedSearch
        } else if (role === 'principal') {
            return isPreSchool ? recommendedSearch44 : recommendedSearch4
        } else if (role === 'teacher') {
            return isPreSchool ? recommendedSearch22 : recommendedSearch2
        } else if (role === 'superadmin') {
            return recommendedSearch5
        } else if (role === 'student') {
            return isPreSchool ? recommendedSearch33 : recommendedSearch3
        } else if (role === 'account') {
            return recommendedSearchAccount
        } else {
            return isPreSchool ? recommendedSearch11 : recommendedSearch
        }
    }
    const [searchResult, setSearchResult] = useState<SearchResult[]>(
        rs() as SearchResult[],
    )
    const [noResult, setNoResult] = useState(false)

    const inputRef = useRef<HTMLInputElement>(null)

    const handleReset = () => {
        setNoResult(false)
        setSearchResult(rs() as SearchResult[])
    }

    const handleSearchOpen = () => {
        setSearchDialogOpen(true)
    }

    const handleSearchClose = () => {
        setSearchDialogOpen(false)
        handleReset()
    }

    const debounceFn = debounce(handleDebounceFn, 200)

    async function handleDebounceFn(query: string) {
        
        if (!query) {
            setSearchResult(rs() as SearchResult[])
            return
        }

        if (noResult) {
            setNoResult(false)
        }

        const lowerCaseQuery = query.toLowerCase()

        const sq = () => {
            const role = userRole(user?.designation_id)
            
            if (role === 'admin') {
                return isPreSchool ? searchQueryPoolData11 : searchQueryPoolData
            } else if (role === 'principal') {
                return isPreSchool ? searchQueryPoolData44 : searchQueryPoolData4
            } else if (role === 'teacher') {
                return isPreSchool ? searchQueryPoolData22 : searchQueryPoolData2
            } else if (role === 'superadmin') {
                return searchQueryPoolData5
            } else if (role === 'student') {
                return isPreSchool ? searchQueryPoolData33 : searchQueryPoolData3
            } else if (role === 'account') {
                return searchQueryPoolDataAccount
            } else {
                return isPreSchool ? searchQueryPoolData11 : searchQueryPoolData
            }
        }

        const filteredResults = sq()?.filter(({ title }) =>
            title.toLowerCase().includes(lowerCaseQuery),
        )

        if (filteredResults && filteredResults.length === 0) {
            setNoResult(true)
            setSearchResult([])
            return
        }

        // Transforming filtered results into the SearchResult structure
        const newSearchResult: SearchResult[] = [
            {
                title: 'Search Results',
                data: filteredResults,
            },
        ]

        setSearchResult(newSearchResult)
    }

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        debounceFn(e.target.value)
    }

    useEffect(() => {
        if (searchDialogOpen) {
            const timeout = setTimeout(() => inputRef.current?.focus(), 100)
            return () => {
                clearTimeout(timeout)
            }
        }
    }, [searchDialogOpen])

    const handleNavigate = () => {
        handleSearchClose()
    }

    // console.log({ rs: rs() })

    return (
        <>
            <div
                className={classNames(className, 'text-2xl')}
                onClick={handleSearchOpen}
            >
                <PiMagnifyingGlassDuotone />
            </div>
            <Dialog
                contentClassName="p-0"
                isOpen={searchDialogOpen}
                closable={false}
                onRequestClose={handleSearchClose}
            >
                <div>
                    <div className="px-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-600">
                        <div className="flex items-center">
                            <HiOutlineSearch className="text-xl" />
                            <input
                                ref={inputRef}
                                className="ring-0 outline-none block w-full p-4 text-base bg-transparent text-gray-900 dark:text-gray-100"
                                placeholder="Search..."
                                onChange={handleSearch}
                            />
                        </div>
                        <Button size="xs" onClick={handleSearchClose}>
                            Esc
                        </Button>
                    </div>
                    <div className="py-6 px-5">
                        <ScrollBar className=" max-h-[350px] overflow-y-auto">
                            {searchResult?.map((result) => (
                                <div key={result?.title} className="mb-4">
                                    <h6 className="mb-3">{result?.title}</h6>
                                    {result?.data?.map((data, index) => (
                                        <ListItem
                                            key={data?.title + index}
                                            icon={data?.icon}
                                            label={data?.title}
                                            url={data?.path}
                                            keyWord={
                                                inputRef.current?.value || ''
                                            }
                                            onNavigate={handleNavigate}
                                        />
                                    ))}
                                </div>
                            ))}
                            {searchResult.length === 0 && noResult && (
                                <div className="my-10 text-center text-lg">
                                    <span>No results for </span>
                                    <span className="heading-text">
                                        {`'`}
                                        {inputRef.current?.value}
                                        {`'`}
                                    </span>
                                </div>
                            )}
                        </ScrollBar>
                    </div>
                </div>
            </Dialog>
        </>
    )
}

const Search = withHeaderItem(_Search)

export default Search
