import { Card } from '@/components/ui'
import { useAtomValue } from 'jotai'
import ViewHeader from './components/ViewHeader'
import { tagValuesAtom } from './util/store'
import Elementary from './components/elementary'

/** Example purpose only */
const BroadSheet = () => {
    // const user = useSessionUser((state) => state.user)

    const tagValues = useAtomValue(tagValuesAtom)

    // const [ptsModal, setPtsModal] = useState(false)

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <ViewHeader />
            </Card>

            {tagValues?.term && tagValues?.session && <Elementary />}

            {(!tagValues?.term || !tagValues?.session) && (
                <Card>
                    <div className="min-h-[45vh] md:min-h-[60vh]">
                        {
                            <div className="w-full flex min-h-[45vh] md:min-h-[60vh] my-auto justify-center items-center">
                                <img
                                    src="/img/others/sheet_teacher.png"
                                    className="h-[300px] md:h-[400px] w-fit object-contain"
                                />
                            </div>
                        }
                    </div>
                </Card>
            )}
        </div>
    )
}

export default BroadSheet
