import { useState, Suspense, lazy } from 'react'
import classNames from 'classnames'
import Drawer from '@/components/ui/Drawer'
import NavToggle from '@/components/shared/NavToggle'
import { DIR_RTL } from '@/constants/theme.constant'
import withHeaderItem, { WithHeaderItemProps } from '@/utils/hoc/withHeaderItem'
import navigationConfig from '@/configs/navigation.config'
import appConfig from '@/configs/app.config'
import { useThemeStore } from '@/store/themeStore'
import { useRouteKeyStore } from '@/store/routeKeyStore'
import { useSessionUser } from '@/store/authStore'
import Logo from './Logo'
import Avatar from '@/components/ui/Avatar'
import {
    SIDE_NAV_WIDTH,
    SIDE_NAV_COLLAPSED_WIDTH,
    SIDE_NAV_CONTENT_GUTTER,
    HEADER_HEIGHT,
    LOGO_X_GUTTER,
} from '@/constants/theme.constant'

const VerticalMenuContent = lazy(
    () => import('@/components/template/VerticalMenuContent'),
)

type MobileNavToggleProps = {
    toggled?: boolean
}

type MobileNavProps = {
    translationSetup?: boolean
}

const MobileNavToggle = withHeaderItem<
    MobileNavToggleProps & WithHeaderItemProps
>(NavToggle)

const MobileNav = ({
    translationSetup = appConfig.activeNavTranslation,
}: MobileNavProps) => {
    const [isOpen, setIsOpen] = useState(false)

    const handleOpenDrawer = () => {
        setIsOpen(true)
    }

    const handleDrawerClose = () => {
        setIsOpen(false)
    }

    const user = useSessionUser((state) => state.user)

    const direction = useThemeStore((state) => state.direction)
    const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey)
    const sideNavCollapse = useThemeStore(
        (state) => state.layout.sideNavCollapse,
    )

    const userAuthority = useSessionUser((state) => state.user.authority)

    const avatarProps = {
        ...{ src: user?.school?.schlogo },
    }

    return (
        <>
            <div className="text-2xl" onClick={handleOpenDrawer}>
                <MobileNavToggle toggled={isOpen} />
            </div>
            <Drawer
                title={
                    <div className="cursor-pointer flex items-center">
                        {user?.school?.schlogo ? (
                            <div className="flex  items-center justify-center pr-[20px] space-x-[10px]">
                                <Avatar
                                    size={sideNavCollapse ? 40 : 50}
                                    {...avatarProps}
                                    className="mx-auto bg-primary"
                                    // className="px-[20px]"
                                />
                                {!sideNavCollapse && (
                                    <p className="font-extrabold uppercase line-clamp-2 text-primary text-start text-[14px]/[15px] ">
                                        {user?.school?.schname}
                                    </p>
                                )}
                            </div>
                        ) : (
                            <Logo
                                imgClass="max-h-10"
                                // mode={mode || defaultMode}
                                type="full"
                                className=""
                            />
                        )}
                    </div>
                }
                isOpen={isOpen}
                bodyClass={classNames('p-0')}
                width={330}
                placement={direction === DIR_RTL ? 'right' : 'left'}
                onClose={handleDrawerClose}
                onRequestClose={handleDrawerClose}
            >
                <Suspense fallback={<></>}>
                    {isOpen && (
                        <VerticalMenuContent
                            collapsed={false}
                            navigationTree={navigationConfig}
                            routeKey={currentRouteKey}
                            userAuthority={userAuthority as string[]}
                            direction={direction}
                            translationSetup={translationSetup}
                            onMenuItemClick={handleDrawerClose}
                            
                        />
                    )}
                </Suspense>
            </Drawer>
        </>
    )
}

export default MobileNav
