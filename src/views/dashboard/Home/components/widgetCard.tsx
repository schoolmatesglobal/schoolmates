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
        <Card className="flex-1">
            <div className="flex justify-between gap-2 relative">
                <div>
                    <h4 className="mb-10">{title}</h4>
                    <h3 className="mb-1">{value}</h3>
                    <div className="inline-flex items-center flex-wrap gap-1">
                        <span>{subtitle}</span>
                    </div>
                </div>
                <div
                    className={classNames(
                        'flex items-center justify-center min-h-12 min-w-12 max-h-12 max-w-12 text-gray-900 rounded-full text-2xl text-white',
                        iconClass,
                    )}
                >
                    {icon}
                </div>
            </div>
        </Card>
    )
}
