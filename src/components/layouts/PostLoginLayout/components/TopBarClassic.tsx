import Header from '@/components/template/Header'
import UserProfileDropdown from '@/components//template/UserProfileDropdown'
import HeaderLogo from '@/components/template/HeaderLogo'
import MobileNav from '@/components/template/MobileNav'
import HorizontalNav from '@/components/template/HorizontalNav'
import LayoutBase from '@/components//template/LayoutBase'
import useResponsive from '@/utils/hooks/useResponsive'
import { LAYOUT_TOP_BAR_CLASSIC } from '@/constants/theme.constant'
import type { CommonProps } from '@/@types/common'
import Search from '@/components/template/Search'
import AnnouncementBar from '@/components/template/AnnouncementBar'
import { useState } from 'react'

const TopBarClassic = ({ children }: CommonProps) => {
    const { larger, smaller } = useResponsive()
    
    // Hardcoded boolean for announcement visibility - will be replaced with API value later
    const [showAnnouncement, setShowAnnouncement] = useState(true)
    const isAnnouncementEnabled = true // This will come from API later

    return (
        <LayoutBase
            type={LAYOUT_TOP_BAR_CLASSIC}
            className="app-layout-top-bar-classic flex flex-auto flex-col min-h-screen"
        >
            {/* Announcement Bar - Always at the top */}
            {isAnnouncementEnabled && (
                <AnnouncementBar 
                    isVisible={showAnnouncement}
                    onClose={() => setShowAnnouncement(false)}
                />
            )}
            
            <div className="flex flex-auto min-w-0">
                <div className="flex flex-col flex-auto min-h-screen min-w-0 relative w-full">
                    <Header
                        container
                        className="shadow dark:shadow-2xl"
                        headerStart={
                            <>
                                {smaller.lg && <MobileNav />}
                                <HeaderLogo />
                            </>
                        }
                        headerMiddle={<>{larger.lg && <HorizontalNav />}</>}
                        headerEnd={
                            <>
                                <Search />
                                <UserProfileDropdown hoverable={false} />
                            </>
                        }
                    />
                    {children}
                </div>
            </div>
        </LayoutBase>
    )
}

export default TopBarClassic
