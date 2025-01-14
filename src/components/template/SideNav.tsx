import classNames from '@/utils/classNames'
import ScrollBar from '@/components/ui/ScrollBar'
import Logo from '@/components/template/Logo'
import VerticalMenuContent from '@/components/template/VerticalMenuContent'
import { useThemeStore } from '@/store/themeStore'
import { useSessionUser } from '@/store/authStore'
import { useRouteKeyStore } from '@/store/routeKeyStore'
import navigationConfig from '@/configs/navigation.config'
import appConfig from '@/configs/app.config'
import { Link } from 'react-router-dom'
import {
    SIDE_NAV_WIDTH,
    SIDE_NAV_COLLAPSED_WIDTH,
    SIDE_NAV_CONTENT_GUTTER,
    HEADER_HEIGHT,
    LOGO_X_GUTTER,
} from '@/constants/theme.constant'
import type { Mode } from '@/@types/theme'
import Avatar from '@/components/ui/Avatar'
import { PiGraduationCapDuotone, PiUserDuotone } from 'react-icons/pi'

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

    // const { getSchoolQuery } = useHome()

    const user = useSessionUser((state) => state.user)

    const avatarProps = {
        ...{ src: user?.school?.schlogo },
    }

    const currentRouteKey = useRouteKeyStore((state) => state.currentRouteKey)

    const userAuthority = useSessionUser((state) => state.user.authority)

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
                            <Avatar
                                size={sideNavCollapse ? 40 : 45}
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
                        userAuthority={userAuthority || []}
                    />
                </ScrollBar>
            </div>
        </div>
    )
}

export default SideNav
