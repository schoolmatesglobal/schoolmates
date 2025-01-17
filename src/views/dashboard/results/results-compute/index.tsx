import { Card } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import ComputeHeader from './components/ComputeHeader'
import { useState } from 'react'

/** Example purpose only */
const ResultCompute = () => {
    const user = useSessionUser((state) => state.user)

    const [ptsModal, setPtsModal] = useState(false)

    return (
        <Card
            header={{
                content: (
                    <ComputeHeader
                        ptsModal={ptsModal}
                        setPtsModal={setPtsModal}
                    />
                ),
            }}
        >
            <div className="min-h-[50vh] md:min-h-[70vh]">
                {/* <p className="">ResultCompute for Non-preschool</p> */}
                <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                    <img
                        src="/img/others/result_teacher.png"
                        className="h-[300px] md:h-[400px] w-fit object-contain"
                    />
                </div>
            </div>
        </Card>
    )
}

export default ResultCompute
