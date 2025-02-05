import { useAtomValue } from 'jotai'
import React from 'react'
import { tagValuesAtom } from '../../util/store'
import FirstHalf from './FirstHalf'
import SecondHalf from './SecondHalf'

const Elementary = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    return (
        <div>
            {tagValues.period?.value === 'First Half' && <FirstHalf />}
            {/* <FirstHalf /> */}
            {/* {<SecondHalf />} */}
            {tagValues.period?.value === 'Second Half' && <SecondHalf />}
        </div>
    )
}

export default Elementary
