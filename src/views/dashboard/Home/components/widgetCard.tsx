import { Card } from '@/components/ui'
import classNames from '@/utils/classNames'
import { ReactNode } from 'react'

type WidgetProps = {
    title: string
    subtitle: string
    value: string | number | ReactNode
    icon: ReactNode
    iconClass: string
}

export const WidgetCard = ({
    title,
    subtitle,
    value,
    icon,
    iconClass,
}: WidgetProps) => {
    return (
        <Card className="flex-1 p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className={classNames(
                                'flex items-center justify-center h-12 w-12 rounded-lg text-white text-xl shadow-sm',
                                iconClass,
                            )}
                        >
                            {icon}
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</h4>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
                        </div>
                    </div>
                    {subtitle && (
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            {subtitle}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    )
}
