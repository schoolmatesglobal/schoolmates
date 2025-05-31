import { InputGroup } from '@/components/ui'
import { useAtom } from 'jotai'
import {
    assessment1Atom2,
    assessment2Atom2,
    assessment3Atom2,
} from '../util/store'
import InputCard from './InputCard'

export const CustomSettings2 = ({ loading }: { loading: boolean }) => {
    const [assessment1, setAssessment1] = useAtom(assessment1Atom2)
    const [assessment2, setAssessment2] = useAtom(assessment2Atom2)
    const [assessment3, setAssessment3] = useAtom(assessment3Atom2)

    const handleChange = (
        value: string,
        which: 'assessment1' | 'assessment2' | 'assessment3',
    ) => {
        // Sanitize input to digits only
        const numericValue = value.replace(/\D/g, '')
        let current = Math.min(parseInt(numericValue || '0', 10), 38)
        if (current < 1) current = 1

        const remaining = 40 - current

        if (which === 'assessment1') {
            let a2 = Math.floor(remaining / 2)
            let a3 = remaining - a2
            if (a2 === 0) a2 = 1
            if (a3 === 0) a3 = 1
            const correctedTotal = current + a2 + a3
            if (correctedTotal > 40) {
                a3 -= correctedTotal - 40
            }
            setAssessment1(current.toString())
            setAssessment2(a2.toString())
            setAssessment3(a3.toString())
        } else if (which === 'assessment2') {
            let a1 = Math.floor(remaining / 2)
            let a3 = remaining - a1
            if (a1 === 0) a1 = 1
            if (a3 === 0) a3 = 1
            const correctedTotal = current + a1 + a3
            if (correctedTotal > 40) {
                a3 -= correctedTotal - 40
            }
            setAssessment2(current.toString())
            setAssessment1(a1.toString())
            setAssessment3(a3.toString())
        } else if (which === 'assessment3') {
            let a1 = Math.floor(remaining / 2)
            let a2 = remaining - a1
            if (a1 === 0) a1 = 1
            if (a2 === 0) a2 = 1
            const correctedTotal = current + a1 + a2
            if (correctedTotal > 40) {
                a2 -= correctedTotal - 40
            }
            setAssessment3(current.toString())
            setAssessment1(a1.toString())
            setAssessment2(a2.toString())
        }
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
                            handleChange(e.target.value, 'assessment1')
                        }
                    />
                    <InputCard
                        subtitle="Assessment 2"
                        value={assessment2}
                        loading={loading}
                        onChange={(e) =>
                            handleChange(e.target.value, 'assessment2')
                        }
                    />
                    <InputCard
                        subtitle="Assessment 3"
                        value={assessment3}
                        loading={loading}
                        onChange={(e) =>
                            handleChange(e.target.value, 'assessment3')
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
                <span className="font-bold">NB:</span> Assess. 1, Assess. 2 and
                Assess. 3 must add up to 40 Mks, and none should be zero.
            </p>
        </div>
    )
}
