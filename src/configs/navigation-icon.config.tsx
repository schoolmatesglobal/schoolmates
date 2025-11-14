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
    PiGraduationCapDuotone,
    PiChalkboardDuotone,
    PiClipboardTextDuotone,
    PiStudentDuotone,
    PiBookDuotone,
    PiBankDuotone,
    PiAirplayDuotone,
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
    studentsMenu: <PiStudentDuotone />,
    account: <PiBankDuotone />,
    groupCollapseMenu: <PiBookBookmarkDuotone />,
    groupMenu: <PiBagSimpleDuotone />,
    skills: <PiBrainDuotone />,
    schoolSetup: <PiGraduationCapDuotone />,
    academicSetup: <PiChalkboardDuotone />,
    reports: <PiClipboardTextDuotone />,
    assignment: <PiBookDuotone />,
    lessonNote: <PiBookBookmarkDuotone />,
    cbt: <PiAirplayDuotone />,
}

export default navigationIcon
