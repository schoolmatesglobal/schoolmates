import { Card } from '@/components/ui'
import { useAtomValue } from 'jotai'
import SheetHeader from './components/SheetHeader'
import Elementary from './components/elementary'
import { tagValuesAtom } from './util/store'

const SheetSettingsPage = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    return (
        <div className="flex flex-col space-y-2 md:space-y-3">
            <Card>
                <SheetHeader />
            </Card>
            {tagValues?.period?.value && <Elementary />}
        </div>
    )
}

export default SheetSettingsPage
