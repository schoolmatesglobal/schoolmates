import {
    PiHouseLineDuotone,
    PiArrowsInDuotone,
    PiBookOpenUserDuotone,
    PiBookBookmarkDuotone,
    PiAcornDuotone,
    PiBagSimpleDuotone,
    PiGearDuotone,
    PiPencilSlashDuotone,
    PiBookOpenTextDuotone,
    PiNotePencilDuotone,
    PiNoteDuotone,
    PiPersonSimpleBikeDuotone,
    PiBrainDuotone,
} from 'react-icons/pi'
import type { JSX } from 'react'

export type NavigationIcons = Record<string, JSX.Element>

const navigationIcon: NavigationIcons = {
    home: <PiHouseLineDuotone />,
    singleMenu: <PiAcornDuotone />,
    resultSettings: <PiGearDuotone />,
    resultAction: <PiPencilSlashDuotone />,
    resultCompute: <PiNotePencilDuotone />,
    resultView: <PiNoteDuotone />,
    broadSheet: <PiBookOpenTextDuotone />,
    extraCurricular: <PiPersonSimpleBikeDuotone />,
    collapseMenu: <PiArrowsInDuotone />,
    groupSingleMenu: <PiBookOpenUserDuotone />,
    groupCollapseMenu: <PiBookBookmarkDuotone />,
    groupMenu: <PiBagSimpleDuotone />,
    skills: <PiBrainDuotone />,
}

export default navigationIcon
