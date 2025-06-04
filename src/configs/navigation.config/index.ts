import {
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
    NAV_ITEM_TYPE_TITLE,
} from '@/constants/navigation.constant'

import type { NavigationTree } from '@/@types/navigation'

const navigationConfig: NavigationTree[] = [
    // Home Dashboard
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        translateKey: 'nav.home',
        icon: 'home',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [],
        subMenu: [
            {
                key: 'home',
                path: '/home',
                title: 'Dashboard',
                translateKey: 'nav.home',
                icon: 'home',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
        ],
    },
    // Results
    {
        key: 'results',
        path: '',
        title: 'Results',
        translateKey: 'nav.results',
        icon: 'groupMenu',
        type: NAV_ITEM_TYPE_TITLE,
        authority: ['admin', 'teacher', 'student', 'principal', 'superadmin'],
        subMenu: [
            // Result Settings
            {
                key: 'results.settings',
                path: `results/settings`,
                title: 'Result Settings',
                translateKey: 'nav.results.settings',
                icon: 'resultSettings',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: ['admin', 'principal', 'superadmin'],
                subMenu: [
                    // Score Settings
                    {
                        key: 'results.settings.scores',
                        path: `results/settings/scores`,
                        title: 'Score Settings',
                        translateKey: 'nav.results.settings.scores',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['admin', 'principal', 'superadmin'],
                        subMenu: [],
                    },
                    // Grading Settings
                    {
                        key: 'results.settings.grading',
                        path: `results/settings/grading`,
                        title: 'Grading Settings',
                        translateKey: 'nav.results.settings.grading',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['admin', 'principal', 'superadmin'],
                        subMenu: [],
                    },
                    // Sheet Settings
                    {
                        key: 'results.settings.sheet',
                        path: `results/settings/sheet`,
                        title: 'Sheet Settings',
                        translateKey: 'nav.results.settings.sheet',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['admin', 'principal', 'superadmin'],
                        subMenu: [],
                    },
                    // Grade Point
                    {
                        key: 'results.settings.grade-point',
                        path: `results/settings/grade-point`,
                        title: 'Grade Point',
                        translateKey: 'nav.results.settings.grade-point',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['admin', 'principal', 'superadmin'],
                        subMenu: [],
                    },
                    // Resumption Dates
                    {
                        key: 'results.settings.resumption',
                        path: `results/settings/resumption`,
                        title: 'Resumption Dates',
                        translateKey: 'nav.results.settings.resumption',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['admin', 'principal', 'superadmin'],
                        subMenu: [],
                    },
                ],
            },
            // Result Action
            {
                key: 'results.result',
                path: '',
                title: 'Result Action',
                translateKey: 'nav.results.result',
                icon: 'resultCompute',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [
                    'admin',
                    'teacher',
                    'student',
                    'principal',
                    'superadmin',
                ],
                subMenu: [
                    {
                        key: 'results.action.compute',
                        path: `results/action/compute`,
                        title: 'Compute',
                        translateKey: 'nav.results.action.compute',
                        icon: 'resultCompute',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: ['teacher'],
                        subMenu: [],
                    },
                    {
                        key: 'results.action.view',
                        path: `results/action/view`,
                        title: 'View',
                        translateKey: 'nav.results.action.view',
                        icon: 'resultView',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [
                            'admin',
                            'teacher',
                            'student',
                            'principal',
                            'superadmin',
                        ],
                        subMenu: [],
                    },
                    // {
                    //     key: 'results.action.preview',
                    //     path: `results/action/pre-view`,
                    //     title: 'PreSchool View',
                    //     translateKey: 'nav.resultsAction.preview',
                    //     icon: 'resultView',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: ['admin', 'teacher', 'student'],
                    //     subMenu: [],
                    // },
                ],
            },
            // Broad Sheet
            {
                key: 'results.broadsheet',
                path: `results/broadsheet`,
                title: 'Broad Sheet',
                translateKey: 'nav.results.broadsheet',
                icon: 'broadSheet',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin', 'teacher', 'principal', 'superadmin'],
                subMenu: [],
            },
            // Extra Curricular
            {
                key: 'results.extra-curricular',
                path: `results/extra-curricular`,
                title: 'Extra Curricular',
                translateKey: 'nav.results.extra-curricular',
                icon: 'extraCurricular',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin', 'principal', 'superadmin'],
                subMenu: [],
            },
            //    Reports
            {
                key: 'results.reports',
                path: `results/reports`,
                title: 'Reports',
                translateKey: 'nav.results.reports',
                icon: 'skills',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin', 'principal', 'superadmin'],
                subMenu: [],
            },
        ],
    },
]

export default navigationConfig
