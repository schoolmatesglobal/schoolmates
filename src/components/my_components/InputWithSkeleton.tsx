import { Skeleton } from '../ui'

const InputWithSkeleton = ({
    children,
    loading,
    noData = false,
}: {
    children: React.ReactNode
    loading: boolean
    noData?: boolean
}) => {
    return (
        <div className="">
            {!loading && children}
            {loading && (
                <Skeleton
                    width={'100%'}
                    height={50}
                    className="rounded-[10px]"
                    animation={!noData}
                />
            )}
        </div>
    )
}

export default InputWithSkeleton
