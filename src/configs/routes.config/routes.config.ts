import { lazy } from 'react'
import authRoute from './authRoute'
import othersRoute from './othersRoute'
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
// import { RESULTS_PREFIX_PATH } from '@/constants/route.constant'

export const publicRoutes: Routes = [...authRoute]

export const protectedRoutes: Routes = [
    // Home Dashboard
    {
        key: 'home',
        path: '/home',
        component: lazy(() => import('@/views/dashboard/Home')),
        authority: [],
        authority2: [],
        authority3: [],
    },
    // Result Score Settings
    {
        key: 'results.settings.scores',
        path: `results/settings/scores`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/scores'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Score Settings',
                description: 'Manage result score details',
                contained: true,
            },
            footer: true,
        },
    },
    // Result Grading Settings
    {
        key: 'results.settings.grading',
        path: `results/settings/grading`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/grading'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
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
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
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
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Grading',
                description: 'Create result grading details',
                contained: true,
            },
            footer: false,
        },
    },
    // Result Sheet Settings
    {
        key: 'results.settings.sheet',
        path: `results/settings/sheet`,
        component: lazy(
            () => import('@/views/dashboard/results/results-settings/sheet'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Sheet Settings',
                description: 'Manage result sheet appearance',
                contained: true,
            },
            footer: true,
        },
    },

    // Result Grade Point
    {
        key: 'results.settings.grade-point',
        path: `results/settings/grade-point`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/results-settings/grade-point'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Grade Points',
                description: 'Result grade points',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'results.settings.grade-point-edit',
        path: `results/settings/grade-point/:id`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/results-settings/grade-point/edit'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Grade Point',
                description: 'Update result grade point',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'results.settings.grade-point-create',
        path: `results/settings/grade-point-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/results/results-settings/grade-point/create'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Grade Point',
                description: 'Create result grade point',
                contained: true,
            },
            footer: false,
        },
    },

    // Resumption
    {
        key: 'results.settings.resumption',
        path: `results/settings/resumption`,
        component: lazy(
            () =>
                import('@/views/dashboard/results/results-settings/resumption'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Closing / Resumption Date',
                description: 'Closing / Resumption Date Settings',
                contained: true,
            },
            footer: true,
        },
    },

    // Extra curricular

    {
        key: 'results.extra-curricular',
        path: `results/extra-curricular`,
        component: lazy(
            () => import('@/views/dashboard/results/extra-curricular'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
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
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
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
        key: 'results.skills',
        path: `results/skills`,
        component: lazy(() => import('@/views/dashboard/results/skills')),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Skills',
                description: 'Create skills details',
                contained: true,
            },
            footer: true,
        },
    },

    {
        key: 'results.skills-create',
        path: `results/skills-create`,
        component: lazy(
            () => import('@/views/dashboard/results/skills/skills-create'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Skill Type',
                description: 'Create Skill Type',
                contained: true,
            },
            footer: false,
        },
    },

    {
        key: 'results.skills-edit',
        path: `results/skills/:id`,
        component: lazy(
            () => import('@/views/dashboard/results/skills/skills-edit'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Skill Type',
                description: 'Edit Skill Type',
                contained: true,
            },
            footer: false,
        },
    },

    {
        key: 'results.reports',
        path: `results/reports`,
        component: lazy(() => import('@/views/dashboard/results/reporting')),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Reports',
                description: 'Create reports details',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'results.reports-create',
        path: `results/reports-create`,
        component: lazy(
            () => import('@/views/dashboard/results/reporting/reports-create'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Report Type',
                description: 'Create Report Type',
                contained: true,
            },
            footer: false,
        },
    },

    {
        key: 'results.reports-edit',
        path: `results/reports/:id`,
        component: lazy(
            () => import('@/views/dashboard/results/reporting/reports-edit'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Report Type',
                description: 'Edit Report Type',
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
        authority: [TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    {
        key: 'results.action.view',
        path: `results/action/view`,
        component: lazy(() => import('@/views/dashboard/results/results-view')),
        authority: [ADMIN, TEACHER, PRINCIPAL, SUPERADMIN, STUDENT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    {
        key: 'results.broadsheet',
        path: '/results/broadsheet',
        component: lazy(() => import('@/views/dashboard/results/broadsheet')),
        authority: [ADMIN, TEACHER, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    ...othersRoute,
]
