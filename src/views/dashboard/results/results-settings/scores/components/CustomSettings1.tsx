import { InputGroup } from '@/components/ui'
import InputCard from './InputCard'
import { useAtom } from 'jotai'
import { assessment1Atom, assessment2Atom } from '../util/store'

const CustomSettings1 = ({ loading }: { loading: boolean }) => {
    const [assessment1, setAssessment1] = useAtom(assessment1Atom)
    const [assessment2, setAssessment2] = useAtom(assessment2Atom)

    const sanitizeInput = (value: string): string => {
        // Remove non-digit characters
        const numeric = value.replace(/\D/g, '')
        if (!numeric) return ''
        // Clamp to max of 40
        const num = Math.min(parseInt(numeric, 10), 40)
        return num.toString()
    }

    const handleAssessmentChange = (
        value: string,
        setter: (val: string) => void,
    ) => {
        const sanitized = sanitizeInput(value)
        setter(sanitized)
    }

    const handleChange = (
        value: string,
        which: 'assessment1' | 'assessment2',
    ) => {
        // Remove any non-digit characters
        const numericValue = value.replace(/\D/g, '')
        const parsedValue = parseInt(numericValue || '0', 10)

        // Clamp the value between 0 and 40
        const clampedValue = Math.min(parsedValue, 40)
        const otherValue = 40 - clampedValue

        if (which === 'assessment1') {
            setAssessment1(clampedValue.toString())
            setAssessment2(otherValue.toString())
        } else {
            setAssessment2(clampedValue.toString())
            setAssessment1(otherValue.toString())
        }
    }

    return (
        <div>
            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-5 max-w-[1200px] items-start mx-auto">
                {/* Assessments */}
                <InputGroup className="flex flex-col space-y-5 col-span-1 col-start-1 sm:col-end-2 md:col-start-2 md:col-end-4 lg:col-start-2 lg:col-span-2">
                    <InputCard
                        title="Assessment"
                        subtitle="Assess. 1"
                        value={assessment1}
                        loading={loading}
                        onChange={(e) =>
                            handleAssessmentChange(
                                e.target.value,
                                setAssessment1,
                            )
                        }
                    />
                    <InputCard
                        subtitle="Assess. 2"
                        value={assessment2}
                        loading={loading}
                        onChange={(e) =>
                            handleAssessmentChange(
                                e.target.value,
                                setAssessment2,
                            )
                        }
                    />
                </InputGroup>

                {/* Exam */}
                <InputGroup className="col-span-1 col-start-1 sm:col-start-2 md:col-start-4 md:col-end-6 lg:col-start-4 lg:col-span-2">
                    <InputCard
                        title="Exam"
                        subtitle="Exam"
                        value="60"
                        loading={loading}
                        disabled={true}
                    />
                </InputGroup>

                {/* Total */}
                <InputGroup className="col-span-2 sm:col-end-3 md:col-start-2 md:col-span-4 lg:col-start-6 lg:col-span-2">
                    <InputCard
                        title="Total"
                        subtitle="Total"
                        value="100"
                        loading={loading}
                        disabled={true}
                    />
                </InputGroup>
            </div>

            <p className="w-full text-center mt-[30px]">
                <span className="font-bold">NB:</span> Assess. 1 and Assess. 2
                must add up to 40 Mks, and none should be zero.
            </p>
        </div>
    )
}

export default CustomSettings1
