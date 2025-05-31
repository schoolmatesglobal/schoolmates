import { InputGroup, Skeleton } from '@/components/ui'
import InputCard from './InputCard'

const DefaultSettings = ({ loading }: { loading: boolean }) => {
    return (
        <div className="py-5 grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-5 max-w-[1200px] mx-auto">
            {/* Midterm */}
            <InputGroup className="col-span-1 col-start-1 sm:col-end-2 md:col-start-2 md:col-end-4 lg:col-start-2 lg:col-span-2">
                <InputCard
                    title="Assessment"
                    subtitle="Midterm"
                    value="40"
                    disabled={true}
                    loading={loading}
                />
            </InputGroup>
            {/* exam */}
            <InputGroup className="col-span-1 col-start-1 sm:col-start-2 md:col-start-4 md:col-end-6 lg:col-start-4 lg:col-span-2 ">
                <InputCard
                    title="Exam"
                    subtitle="Exam"
                    value="60"
                    disabled={true}
                    loading={loading}
                />
            </InputGroup>
            {/* Total */}
            <InputGroup className="col-span-2 sm:col-end-3 md:col-start-2 md:col-span-4 lg:col-start-6 lg:col-span-2">
                <InputCard
                    title="Total"
                    subtitle="Total"
                    value="100"
                    disabled={true}
                    loading={loading}
                />
            </InputGroup>
        </div>
    )
}

export default DefaultSettings
