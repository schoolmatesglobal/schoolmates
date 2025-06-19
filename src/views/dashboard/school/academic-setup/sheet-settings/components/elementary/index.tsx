import React from 'react'
import SecondHalf from './SecondHalf'
import { useAtomValue } from 'jotai'
import { tagValuesAtom } from '../../util/store'
import Firsthalf from './Firsthalf'
import SecondHalfEnd from './SecondHalfEnd'

const Elementary = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    console.log({ tagValues })

    return (
        <div>
            {tagValues.period?.value === 'First Half' && <Firsthalf />}
            {tagValues.period?.value === 'Second Half' && (
                <>
                    {tagValues.term?.value !== 'Third Term' && <SecondHalf />}
                    {tagValues.term?.value === 'Third Term' && (
                        <SecondHalfEnd />
                    )}
                </>
            )}
        </div>
    )
}

export default Elementary
