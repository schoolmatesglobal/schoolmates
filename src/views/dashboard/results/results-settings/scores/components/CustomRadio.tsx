import { Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'

export const CustomRadio = ({
    id,
    settings,
    setSettings,
    title,
    hasOnClick,
    loading,
}: {
    id: string
    settings: string
    setSettings: React.Dispatch<React.SetStateAction<string>>
    title: string
    hasOnClick?: boolean
    loading?: boolean
}) => {
    console.log({ id, settings })
    return (
        <div
            className="flex items-center space-x-[10px] cursor-pointer group"
            onClick={() => {
                if (!hasOnClick) return
                setSettings(id)
            }}
        >
            {loading ? (
                <Skeleton
                    width={20}
                    height={20}
                    className="rounded-full"
                    animation={true}
                />
            ) : (
                <div
                    className={classNames(
                        'size-[15px] rounded-full ring-[2px] ring-black/30 group-hover:ring-primary group-hover:ring-[3px] transition',
                        {
                            'ring-[5px] group-hover:ring-[5px] ring-primary':
                                hasOnClick && settings === id,
                            'ring-primary ring-[5px] group-hover:ring-[5px] ':
                                !hasOnClick && settings !== '1',
                        },
                    )}
                />
            )}
            {loading ? (
                <Skeleton
                    width={100}
                    height={20}
                    className="rounded-[10px]"
                    animation={true}
                />
            ) : (
                <p
                    className={classNames(
                        'group-hover:text-primary transition',
                        {
                            'text-primary ': hasOnClick && settings === id,
                            'text-primary whitespace-nowrap':
                                !hasOnClick && settings !== '1',
                        },
                    )}
                >
                    {title}
                </p>
            )}
        </div>
    )
}
