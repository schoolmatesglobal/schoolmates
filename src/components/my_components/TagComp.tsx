import { Tag } from '@/components/ui'
import classNames from '@/utils/classNames'

export const TagComp = ({
    value,
    defaultValue,
    state,
}: {
    value: string | undefined | null
    defaultValue?: string | undefined
    state: 'Success' | 'Error' | 'Default' | 'Warning'
}) => {
    return (
        <div className="">
            {
                <Tag
                    prefix
                    prefixClass={classNames('bg-gray-300', {
                        'bg-primary': defaultValue && value,
                        'bg-green-600': !defaultValue && state === 'Success',
                        'bg-red-500': !defaultValue && state === 'Error',
                        'bg-yellow-600': !defaultValue && state === 'Warning',
                    })}
                    className={classNames('', {
                        'bg-primary-subtle': defaultValue && value,
                        'bg-green-100': !defaultValue && state === 'Success',
                        'bg-red-100': !defaultValue && state === 'Error',
                        'bg-yellow-100': !defaultValue && state === 'Warning',
                    })}
                >
                    <p
                        className={classNames('text-gray-400', {
                            'text-primary': defaultValue && value,
                            'text-green-600':
                                !defaultValue && state === 'Success',
                            'text-red-600': !defaultValue && state === 'Error',
                            'text-yellow-600':
                                !defaultValue && state === 'Warning',
                        })}
                    >
                        {value || defaultValue}
                    </p>
                </Tag>
            }
        </div>
    )
}
