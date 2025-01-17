import { Card } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import ComputeHeader from './components/ViewHeader'
import { useState } from 'react'
import ViewHeader from './components/ViewHeader'

/** Example purpose only */
const ResultView = () => {
    const user = useSessionUser((state) => state.user)

    const [ptsModal, setPtsModal] = useState(false)

    return (
        <Card
            header={{
                content: (
                    <ViewHeader ptsModal={ptsModal} setPtsModal={setPtsModal} />
                ),
            }}
        >
            <div className="min-h-[70vh]">
                {/* <p className="">ResultCompute for Non-preschool</p> */}
                <div className="w-full flex min-h-[70vh] my-auto justify-center items-center">
                    <img
                        src="/img/others/result_teacher.png"
                        className="h-[400px] w-fit"
                    />
                </div>
            </div>
        </Card>
    )
}

export default ResultView
