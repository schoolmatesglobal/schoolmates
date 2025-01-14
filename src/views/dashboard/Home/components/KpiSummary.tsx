import Card from '@/components/ui/Card'
import GrowShrinkValue from '@/components/shared/GrowShrinkValue'
import classNames from '@/utils/classNames'
import { NumericFormat } from 'react-number-format'
import {
    TbMoneybag,
    TbReportMoney,
    TbRefreshAlert,
    TbMagnet,
} from 'react-icons/tb'
import type { ReactNode } from 'react'
import type { KpiSummaryData } from '../types'

type KpiSummaryProps = {
    data: KpiSummaryData
}

type SummarySegmentProps = {
    title: string
    value: string | number | ReactNode
    growShrink: number
    icon: ReactNode
    iconClass: string
    className?: string
}

const SummarySegment = ({
    title,
    value,
    growShrink,
    icon,
    iconClass,
    className,
}: SummarySegmentProps) => {
    return (
        <div className={classNames('flex flex-col gap-2 py-4 px-6', className)}>
            <div
                className={classNames(
                    'flex items-center justify-center min-h-12 min-w-12 max-h-12 max-w-12 text-gray-900 rounded-full text-2xl',
                    iconClass,
                )}
            >
                {icon}
            </div>
            <div className="mt-4">
                <div className="mb-1">{title}</div>
                <h3 className="mb-1">{value}</h3>
                <div className="inline-flex items-center flex-wrap gap-1">
                    <GrowShrinkValue
                        className="font-bold"
                        value={growShrink}
                        suffix="%"
                        positiveIcon="+"
                        negativeIcon=""
                    />
                    <span>vs last month</span>
                </div>
            </div>
        </div>
    )
}

const KpiSummary = ({ data }: KpiSummaryProps) => {
    return (
        <Card>
            <div className="flex items-center justify-between">
                <h4>Kpi summary</h4>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
                <SummarySegment
                    title="Total marketing spend"
                    value={
                        <NumericFormat
                            prefix="$"
                            displayType="text"
                            value={data.totalMarketingSpend.value}
                            thousandSeparator={true}
                        />
                    }
                    growShrink={data.totalMarketingSpend.growShrink}
                    icon={<TbMoneybag />}
                    iconClass="bg-rose-200"
                    className="border-b border-r-0 md:border-b-0 md:border-r border-gray-200 dark:border-gray-700"
                />
              
            </div>
        </Card>
    )
}

export default KpiSummary
