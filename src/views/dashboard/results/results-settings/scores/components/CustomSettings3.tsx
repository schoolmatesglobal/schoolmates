import { InputGroup } from '@/components/ui'
import InputCard from './InputCard'

export const CustomSettings3 = () => {
    return (
        <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-6  lg:grid-cols-8 lg:gap-5 max-w-[1200px] items-start mx-auto">
            {/* Midterm */}
            <InputGroup className="flex flex-col space-y-5 col-span-1 col-start-1 sm:col-end-2 md:col-start-2 md:col-end-4 lg:col-start-2 lg:col-span-2">
                <InputCard
                    title="Assessment"
                    subtitle="Assessment 1"
                    value={10}
                />
                <InputCard subtitle="Assessment 2" value={20} />
                <InputCard subtitle="Assessment 3" value={10} />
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


