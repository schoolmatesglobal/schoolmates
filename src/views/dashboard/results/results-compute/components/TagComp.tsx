import { Tag } from '@/components/ui'
import classNames from '@/utils/classNames'

export const TagComp = ({
    value,
    defaultValue,
    state,
}: {
    value: string | undefined
    defaultValue?: string | undefined
    state: 'Success' | 'Error' | 'Default'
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
                    })}
                    className={classNames('', {
                        'bg-primary-subtle': defaultValue && value,
                        'bg-green-100': !defaultValue && state === 'Success',
                        'bg-red-100': !defaultValue && state === 'Error',
                    })}
                >
                    <p
                        className={classNames('text-gray-400', {
                            'text-primary': defaultValue && value,
                            'text-green-600':
                                !defaultValue && state === 'Success',
                            'text-red-600': !defaultValue && state === 'Error',
                        })}
                    >
                        {value || defaultValue}
                    </p>
                </Tag>
            }
        </div>
    )
}
