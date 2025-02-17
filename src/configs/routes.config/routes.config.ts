import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'
import type { Routes } from '@/@types/routes'
// import { RESULTS_PREFIX_PATH } from '@/constants/route.constant'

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
        key: 'results.settings.scores',
        path: `results/settings/scores`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/scores'),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Score Settings',
                description: 'Manage result score details',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'results.settings.sheet',
        path: `results/settings/sheet`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/sheet'),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Sheet Settings',
                description: 'Manage result sheet appearance',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'results.settings.grading',
        path: `results/settings/grading`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/grading'),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Grading Settings',
                description: 'Result grading settings',
                contained: true,
            },
            footer: true,
        },
    },

    {
        key: 'results.settings.grading-edit',
        path: `results/settings/grading/:id`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/results-settings/grading/grading-edit'
                ),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Edit Grading',
                description: 'Update result grading details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'results.settings.grading-create',
        path: `results/settings/grading-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/results-settings/grading/grading-create'
                ),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Create Grading',
                description: 'Create result grading details',
                contained: true,
            },
            footer: false,
        },
    },

    {
        key: 'results.extra-curricular',
        path: `results/extra-curricular`,
        component: lazy(
            () => import('@/views/dashboard/results/extra-curricular'),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Extra Curricular',
                description: 'Result Extra Curricular settings',
                contained: true,
            },
            footer: true,
        },
    },

    {
        key: 'results.extra-curricular-create',
        path: `results/extra-curricular-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/extra-curricular/extra-curricular-create'
                ),
        ),
        authority: ['admin'],
        meta: {
            header: {
                title: 'Create Extra Curricular',
                description: 'Create extra curricular details',
                contained: true,
            },
            footer: false,
        },
    },

    {
        key: 'results.action.compute',
        path: `results/action/compute`,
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
        path: `results/action/view`,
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
