import type { Mode } from '@/@types/theme'
import Logo from '@/components/template/Logo'
import VerticalMenuContent from '@/components/template/VerticalMenuContent'
import Avatar from '@/components/ui/Avatar'
import ScrollBar from '@/components/ui/ScrollBar'
import appConfig from '@/configs/app.config'
import navigationConfig from '@/configs/navigation.config'
import {
    HEADER_HEIGHT,
    LOGO_X_GUTTER,
    SIDE_NAV_COLLAPSED_WIDTH,
    SIDE_NAV_CONTENT_GUTTER,
    SIDE_NAV_WIDTH,
} from '@/constants/theme.constant'
import { useSessionUser } from '@/store/authStore'
import { useRouteKeyStore } from '@/store/routeKeyStore'
import { useThemeStore } from '@/store/themeStore'
import classNames from '@/utils/classNames'
import { Link } from 'react-router-dom'
import { Skeleton } from '../ui'

type SideNavProps = {
    translationSetup?: boolean
    background?: boolean
    className?: string
    contentClass?: string
    mode?: Mode
}

const sideNavStyle = {
    width: SIDE_NAV_WIDTH,
    minWidth: SIDE_NAV_WIDTH,
}

const sideNavCollapseStyle = {
    width: SIDE_NAV_COLLAPSED_WIDTH,
    minWidth: SIDE_NAV_COLLAPSED_WIDTH,
}

const SideNav = ({
    translationSetup = appConfig.activeNavTranslation,
    background = true,
    className,
    contentClass,
    mode,
}: SideNavProps) => {
    const defaultMode = useThemeStore((state) => state.mode)
    const direction = useThemeStore((state) => state.direction)
    const sideNavCollapse = useThemeStore(
        (state) => state.layout.sideNavCollapse,
    )

    const user = useSessionUser((state) => state.user)

    const avatarProps = {
        ...{ src: user?.school?.schlogo },
    }

    const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey)

    const userAuthority = useSessionUser((state) => state.user.authority)
    const userAuthority2 = useSessionUser((state) => state.user.authority2)
    const userAuthority3 = useSessionUser((state) => state.user.authority3)
    // console.log({ isLoading, isFetching })

    return (
        <div
            style={sideNavCollapse ? sideNavCollapseStyle : sideNavStyle}
            className={classNames(
                'side-nav',
                background && 'side-nav-bg',
                !sideNavCollapse && 'side-nav-expand',
                className,
            )}
        >
            <Link
                to={appConfig.authenticatedEntryPath}
                className="side-nav-header flex flex-col justify-center mt-[0px] mb-[0px]"
                style={{ height: HEADER_HEIGHT }}
            >
                <div className="cursor-pointer flex items-center">
                    {user?.school?.schlogo ? (
                        <div className="flex  items-center justify-center px-[20px] space-x-[10px]">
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
                                    className="mx-auto bg-primary ring-[1px] ring-primary"
                                    // className="px-[20px]"
                                />
                            )}
                            {!sideNavCollapse && (
                                <>
                                    {!user?.school?.schname ? (
                                        <div className="w-full ">
                                            <Skeleton
                                                width={150}
                                                className="mb-1"
                                            />
                                            <Skeleton width={100} />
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
                            mode={mode || defaultMode}
                            type={sideNavCollapse ? 'streamline' : 'full'}
                            className={classNames(
                                sideNavCollapse &&
                                    'ltr:ml-[11.5px] ltr:mr-[11.5px]',
                                sideNavCollapse
                                    ? SIDE_NAV_CONTENT_GUTTER
                                    : LOGO_X_GUTTER,
                            )}
                        />
                    )}
                </div>
            </Link>
            <div className={classNames('side-nav-content', contentClass)}>
                <ScrollBar style={{ height: '100%' }} direction={direction}>
                    <VerticalMenuContent
                        collapsed={sideNavCollapse}
                        navigationTree={navigationConfig}
                        routeKey={currentRouteKey}
                        direction={direction}
                        translationSetup={translationSetup}
                        userAuthority={userAuthority as string[]}
                        userAuthority2={userAuthority2 as string[]}
                        userAuthority3={userAuthority3 as string[]}
                    />
                </ScrollBar>
            </div>
        </div>
    )
}

export default SideNav
