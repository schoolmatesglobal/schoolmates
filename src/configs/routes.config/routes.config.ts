import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'
import type { Routes } from '@/@types/routes'
import { RESULTS_PREFIX_PATH } from '@/constants/route.constant'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes: Routes = [
    {
        key: 'home',
        path: '/home',
        component: lazy(() => import('@/views/dashboard/Home')),
        authority: [],
    },
    // {
    //     key: 'home',
    //     path: '/home',
    //     component: lazy(() => import('@/views/Home')),
    //     authority: [],
    // },
    {
        key: 'results.settings',
        path: `${RESULTS_PREFIX_PATH}/settings`,
        component: lazy(
            () => import('@/views/dashboard/results/ResultSettings'),
        ),
        authority: ["admin"],
    },
    {
        key: 'results.action.compute',
        path: `${RESULTS_PREFIX_PATH}/action/compute`,
        component: lazy(
            () => import('@/views/dashboard/results/ResultCompute'),
        ),
        authority: [],
    },
    {
        key: 'results.action.view',
        path: `${RESULTS_PREFIX_PATH}/action/view`,
        component: lazy(() => import('@/views/dashboard/results/ResultView')),
        authority: [],
    },
    {
        key: 'results.broadsheet',
        path: '/results/broadsheet',
        component: lazy(() => import('@/views/dashboard/results/BroadSheet')),
        authority: [],
    },
    ...othersRoute,
]
