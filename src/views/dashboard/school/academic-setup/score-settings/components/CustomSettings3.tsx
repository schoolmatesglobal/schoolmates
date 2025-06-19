import { InputGroup } from '@/components/ui'
import { useAtom } from 'jotai'
import {
    assessment1Atom2,
    assessment2Atom2,
    assessment3Atom2,
    assessment4Atom2,
} from '../util/store'
import InputCard from './InputCard'

export const CustomSettings3 = ({ loading }: { loading: boolean }) => {
    const [assessment1, setAssessment1] = useAtom(assessment1Atom2)
    const [assessment2, setAssessment2] = useAtom(assessment2Atom2)
    const [assessment3, setAssessment3] = useAtom(assessment3Atom2)
    const [assessment4, setAssessment4] = useAtom(assessment4Atom2)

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

    return (
        <div>
            <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-6 lg:grid-cols-8 lg:gap-5 max-w-[1200px] items-start mx-auto">
                {/* Assessments */}
                <InputGroup className="flex flex-col space-y-5 col-span-1 col-start-1 sm:col-end-2 md:col-start-2 md:col-end-4 lg:col-start-2 lg:col-span-2">
                    <InputCard
                        title="Assessment"
                        subtitle="Assessment 1"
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
                        subtitle="Assessment 2"
                        value={assessment2}
                        loading={loading}
                        onChange={(e) =>
                            handleAssessmentChange(
                                e.target.value,
                                setAssessment2,
                            )
                        }
                    />
                    <InputCard
                        subtitle="Assessment 3"
                        value={assessment3}
                        loading={loading}
                        onChange={(e) =>
                            handleAssessmentChange(
                                e.target.value,
                                setAssessment3,
                            )
                        }
                    />
                    <InputCard
                        subtitle="Assessment 4"
                        value={assessment4}
                        loading={loading}
                        onChange={(e) =>
                            handleAssessmentChange(
                                e.target.value,
                                setAssessment4,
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

            <p className="w-full text-center mt-[30px]">
                <span className="font-bold">NB:</span> All 4 assessments must
                sum to 40 marks, and none should be zero.
            </p>
        </div>
    )
}
