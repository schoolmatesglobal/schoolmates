import { useAtomValue } from 'jotai'
import React from 'react'
import { tagValuesAtom } from '../../util/store'
import FirstHalf from './FirstHalf'
import SecondHalf from './SecondHalf'
import SecondHalfEnd from './SecondHalfEnd'

const Elementary = () => {
    const tagValues = useAtomValue(tagValuesAtom)

    return (
        <div>
            {tagValues.period?.value === 'First Half' && <FirstHalf />}
            {/* <FirstHalf /> */}
            {/* {<SecondHalf />} */}
            {tagValues.period?.value === 'Second Half' && (
                <div>
                    {tagValues.term?.value !== 'Third Term' && <SecondHalf />}
                    {tagValues.term?.value === 'Third Term' && (
                        <SecondHalfEnd />
                    )}
                </div>
            )}
        </div>
    )
}

export default Elementary
