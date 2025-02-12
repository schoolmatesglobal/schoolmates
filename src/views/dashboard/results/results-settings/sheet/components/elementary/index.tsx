import React from 'react'
import SecondHalf from './SecondHalf'
import { useAtomValue } from 'jotai'
import { tagValuesAtom } from '../../util/store'
import Firsthalf from './Firsthalf'

const Elementary = () => {
    const tagValues = useAtomValue(tagValuesAtom)
    return (
        <div>
            {tagValues.period?.value === 'First Half' && <Firsthalf />}
            {tagValues.period?.value === 'Second Half' && <SecondHalf />}
        </div>
    )
}

export default Elementary
