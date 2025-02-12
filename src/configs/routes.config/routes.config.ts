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
        key: 'results.settings.scores',
        path: `${RESULTS_PREFIX_PATH}/settings/scores`,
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
        path: `${RESULTS_PREFIX_PATH}/settings/sheet`,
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
        path: `${RESULTS_PREFIX_PATH}/settings/grading`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/grading'),
        ),
        authority: ['admin'],
    },
    {
        key: 'results.settings.gradingEdit',
        path: `${RESULTS_PREFIX_PATH}/settings/grading/:id`,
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
        key: 'results.settings.gradingCreate',
        path: `${RESULTS_PREFIX_PATH}/settings/grading-create`,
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
