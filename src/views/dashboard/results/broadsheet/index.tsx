import { Card } from '@/components/ui'
import { useSessionUser } from '@/store/authStore'
import { useState } from 'react'
import BroadSheetHeader from './components/BroadSheetHeader'

/** Example purpose only */
const BroadSheet = () => {
    const user = useSessionUser((state) => state.user)

    const [ptsModal, setPtsModal] = useState(false)

    return (
        <Card
            header={{
                content: (
                    <BroadSheetHeader
                        ptsModal={ptsModal}
                        setPtsModal={setPtsModal}
                    />
                ),
            }}
        >
            <div className="min-h-[70vh]">
                {/* <p className="">ResultCompute for Non-preschool</p> */}
                <div className="w-full flex min-h-[70vh] my-auto justify-center items-center">
                    <img
                        src="/img/others/sheet_teacher.png"
                        className="h-[400px] w-fit"
                    />
                </div>
            </div>
        </Card>
    )
}

export default BroadSheet
