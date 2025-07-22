import { Skeleton } from '@/components/ui'
import classNames from '@/utils/classNames'

export const PeriodRadio = ({
    id,
    settings,
    setSettings,
    title,
    loading,
}: {
    id: string
    settings: string
    setSettings: (id: string) => void
    title: string
    loading?: boolean
}) => {
    console.log({ id, settings })
    return (
        <div
            className="flex items-center space-x-[10px] cursor-pointer group"
            onClick={() => {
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
                            'ring-primary ring-[5px] group-hover:ring-[5px]':
                                settings === id,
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
                        'group-hover:text-primary transition select-none font-bold',
                        {
                            'text-primary ':  settings === id,
                        },
                    )}
                >
                    {title}
                </p>
            )}
        </div>
    )
}
