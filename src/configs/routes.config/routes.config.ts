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
            () => import('@/views/dashboard/results/results-settings'),
        ),
        authority: ['admin'],
    },
    {
        key: 'results.action.compute',
        path: `${RESULTS_PREFIX_PATH}/action/compute`,
        component: lazy(
            () => import('@/views/dashboard/results/results-compute'),
        ),
        authority: ['teacher'],
    },
    // {
    //     key: 'results.action.precompute',
    //     path: `${RESULTS_PREFIX_PATH}/action/pre-compute`,
    //     component: lazy(
    //         () => import('@/views/dashboard/results/results-compute/preschool'),
    //     ),
    //     authority: ['teacher'],
    // },
    {
        key: 'results.action.view',
        path: `${RESULTS_PREFIX_PATH}/action/view`,
        component: lazy(() => import('@/views/dashboard/results/results-view')),
        authority: ['admin', 'teacher', 'student'],
    },
    // {
    //     key: 'results.action.preview',
    //     path: `${RESULTS_PREFIX_PATH}/action/pre-view`,
    //     component: lazy(
    //         () => import('@/views/dashboard/results/results-view/preschool'),
    //     ),
    //     authority: ['admin', 'teacher', 'student'],
    // },
    {
        key: 'results.broadsheet',
        path: '/results/broadsheet',
        component: lazy(() => import('@/views/dashboard/results/broadsheet')),
        authority: [],
    },
    ...othersRoute,
]
