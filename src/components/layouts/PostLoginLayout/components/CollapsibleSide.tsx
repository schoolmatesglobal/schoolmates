import SideNav from '@/components/template/SideNav'
import Header from '@/components/template/Header'
import SideNavToggle from '@/components/template/SideNavToggle'
import MobileNav from '@/components/template/MobileNav'
import UserProfileDropdown from '@/components//template/UserProfileDropdown'
import LayoutBase from '@/components//template/LayoutBase'
import useResponsive from '@/utils/hooks/useResponsive'
import { LAYOUT_COLLAPSIBLE_SIDE } from '@/constants/theme.constant'
import type { CommonProps } from '@/@types/common'
import Search from '@/components/template/Search'
// import Notification from '@/components/template/Notification'
// import LanguageSelector from '@/components/template/LanguageSelector'
import AnnouncementBar from '@/components/template/AnnouncementBar'
import { useState } from 'react'

const CollapsibleSide = ({ children }: CommonProps) => {
    const { larger, smaller } = useResponsive()
    
    const [showAnnouncement, setShowAnnouncement] = useState(true)
    const isAnnouncementEnabled = true // This will come from API later

    return (
        <LayoutBase
            type={LAYOUT_COLLAPSIBLE_SIDE}
            className="app-layout-collapsible-side flex flex-auto flex-col"
        >
            {/* Announcement Bar - Always at the top */}
            {isAnnouncementEnabled && (
                <AnnouncementBar 
                    isVisible={showAnnouncement}
                    onClose={() => setShowAnnouncement(false)}
                />
            )}
            
            <div className="flex flex-auto min-w-0">
                {larger.lg && <SideNav />}
                <div className="flex flex-col flex-auto min-h-screen min-w-0 relative w-full">
                    <Header
                        className="shadow dark:shadow-2xl"
                        headerStart={
                            <>
                                {smaller.lg && <MobileNav />}
                                {larger.lg && <SideNavToggle />}
                                <Search />
                            </>
                        }
                        headerEnd={
                            <>
                                {/* <LanguageSelector /> */}
                                {/* <Notification /> */}
                                <UserProfileDropdown hoverable={false} />
                            </>
                        }
                    />
                    <div className="h-full flex flex-auto flex-col">
                        {children}
                    </div>
                </div>
            </div>
        </LayoutBase>
    )
}

export default CollapsibleSide
