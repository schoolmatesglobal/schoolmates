import { Input, InputGroup } from '@/components/ui'

export const CustomSettings5 = () => {
    return (
        <div className="py-5 grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 max-w-[1200px] items-start mx-auto">
            {/* Midterm */}
            <InputGroup className="flex flex-col space-y-5 col-span-1 col-start-1 sm:col-end-2 md:col-start-2 md:col-end-4 lg:col-start-2 lg:col-span-2">
                <InputCard
                    title="Assessment"
                    subtitle="Assessment 1"
                    value={10}
                />
                <InputCard subtitle="Assessment 2" value={10} />
                <InputCard subtitle="Assessment 3" value={10} />
                <InputCard subtitle="Assessment 4" value={10} />
            </InputGroup>
            {/* exam */}
            <InputGroup className="col-span-1 col-start-1 sm:col-start-2 md:col-start-4 md:col-end-6 lg:col-start-4 lg:col-span-2 ">
                <InputCard title="Exam" subtitle="Exam" value={60} />
            </InputGroup>
            {/* Total */}
            <InputGroup className="col-span-2 sm:col-end-3 md:col-start-2 md:col-span-4 lg:col-start-6 lg:col-span-2">
                <InputCard title="Total" subtitle="Total" value={100} />
            </InputGroup>
        </div>
    )
}

const InputCard = ({
    title,
    subtitle,
    value,
}: {
    title?: string
    subtitle: string
    value: number
}) => {
    const { Addon } = InputGroup
    return (
        <div className="flex flex-col items-start space-y-3 w-full">
            {title && <h5 className="text-start w-full">{title}</h5>}
            <div className="flex w-full border">
                <Addon className="w-[130px] rounded-none flex justify-center whitespace-nowrap">
                    {subtitle}
                </Addon>
                <Input
                    disabled
                    placeholder={subtitle}
                    className="w-full rounded-none "
                    defaultValue={value}
                />
            </div>
        </div>
    )
}
