import React from 'react'
import FirstHalf from './FirstHalf'
import { useAtomValue } from 'jotai'
import { tagValuesAtom } from '../../util/store'
import SecondHalf from './SecondHalf'

const Elementary = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    // console.log({ tagValues })

    return (
        <div>
            {tagValues.period?.value === 'First Half' && <FirstHalf />}
            {/* {<SecondHalf />} */}
            {tagValues.period?.value === 'Second Half' && <SecondHalf />}
        </div>
    )
}

export default Elementary
