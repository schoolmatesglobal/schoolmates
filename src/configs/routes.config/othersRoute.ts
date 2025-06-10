import type { Routes } from '@/@types/routes'
import {
    ACCOUNT,
    ADMIN,
    ELEMENTARY,
    ENTERPRISEPLAN,
    PREMIUMPLAN,
    PRESCHOOL,
    PRINCIPAL,
    STANDARDPLAN,
    STARTERPLAN,
    STUDENT,
    SUPERADMIN,
    TEACHER,
} from '@/constants/roles.constant'
import { lazy } from 'react'

const othersRoute: Routes = [
    {
        key: 'accessDenied',
        path: `/access-denied`,
        component: lazy(() => import('@/views/others/AccessDenied')),
        authority: [ADMIN, TEACHER, PRINCIPAL, SUPERADMIN, ACCOUNT, STUDENT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [STARTERPLAN, STANDARDPLAN, PREMIUMPLAN, ENTERPRISEPLAN],
        // authority: [ADMIN, USER],
        meta: {
            pageBackgroundType: 'plain',
            pageContainerType: 'contained',
        },
    },
]

export default othersRoute
