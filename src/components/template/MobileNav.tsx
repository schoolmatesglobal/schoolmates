import NavToggle from '@/components/shared/NavToggle'
import Avatar from '@/components/ui/Avatar'
import Drawer from '@/components/ui/Drawer'
import appConfig from '@/configs/app.config'
import navigationConfig from '@/configs/navigation.config'
import { DIR_RTL } from '@/constants/theme.constant'
import { useSessionUser } from '@/store/authStore'
import { useRouteKeyStore } from '@/store/routeKeyStore'
import { useThemeStore } from '@/store/themeStore'
import withHeaderItem, { WithHeaderItemProps } from '@/utils/hoc/withHeaderItem'
import classNames from 'classnames'
import { Suspense, lazy, useState } from 'react'
import { Skeleton } from '../ui'
import Logo from './Logo'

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
    const userAuthority2 = useSessionUser((state) => state.user.authority2)
    const userAuthority3 = useSessionUser((state) => state.user.authority3)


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
                                {!user?.school?.schlogo ? (
                                    <Skeleton
                                        variant="circle"
                                        height={sideNavCollapse ? 30 : 40}
                                        width={sideNavCollapse ? 35 : 45}
                                    />
                                ) : (
                                    <Avatar
                                        size={sideNavCollapse ? 40 : 45}
                                        {...avatarProps}
                                        className="mx-auto bg-primary"
                                        // className="px-[20px]"
                                    />
                                )}
                                {!sideNavCollapse && (
                                    <>
                                        {!user?.school?.schname ? (
                                            <div className="w-full ">
                                                <Skeleton
                                                    width={200}
                                                    className="mb-1"
                                                />
                                                <Skeleton width={150} />
                                            </div>
                                        ) : (
                                            <p className="font-extrabold uppercase line-clamp-2 text-primary text-start text-[13px]/[15px] ">
                                                {user?.school?.schname}
                                            </p>
                                        )}
                                    </>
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
                            userAuthority2={userAuthority2 as string[]}
                            userAuthority3={userAuthority3 as string[]}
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
