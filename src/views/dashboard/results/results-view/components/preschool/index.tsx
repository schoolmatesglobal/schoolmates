import React from 'react'
import { tagValuesAtom } from '../../util/store'
import { useAtomValue } from 'jotai'
import FirstHalf from './FirstHalf'
import SecondHalf from './SecondHalf'

const PreSchool = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    return (
        <div>
            {tagValues.period?.value === 'First Half' && <FirstHalf />}
            {/* {<SecondHalf />} */}
            {tagValues.period?.value === 'Second Half' && <SecondHalf />}
        </div>
    )
}

export default PreSchool
