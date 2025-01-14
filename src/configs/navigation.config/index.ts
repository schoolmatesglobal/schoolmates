import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_ITEM,
    NAV_ITEM_TYPE_COLLAPSE,
} from '@/constants/navigation.constant'

import type { NavigationTree } from '@/@types/navigation'
import { RESULTS_PREFIX_PATH } from '@/constants/route.constant'

const navigationConfig: NavigationTree[] = [
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        translateKey: 'nav.home',
        icon: 'home',
        type: NAV_ITEM_TYPE_ITEM,
        authority: [],
        subMenu: [],
    },

    {
        key: 'results',
        path: '',
        title: 'Results',
        translateKey: 'Results',
        icon: 'groupMenu',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [],
        subMenu: [
            {
                key: 'results.settings',
                path: `${RESULTS_PREFIX_PATH}/settings`,
                title: 'Result Settings',
                translateKey: 'nav.resultsSettings',
                icon: 'resultSettings',
                type: NAV_ITEM_TYPE_ITEM,
                authority: ['admin'],
                subMenu: [],
            },
            {
                key: 'results.result',
                path: '',
                title: 'Result Action',
                translateKey: 'nav.results.result',
                icon: 'resultAction',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                subMenu: [
                    {
                        key: 'results.action.compute',
                        path: `${RESULTS_PREFIX_PATH}/action/compute`,
                        title: 'Compute',
                        translateKey: 'nav.resultsAction.compute',
                        icon: '',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        subMenu: [],
                    },
                    {
                        key: 'results.action.view',
                        path: `${RESULTS_PREFIX_PATH}/action/view`,
                        title: 'View',
                        translateKey: 'nav.resultsAction.view',
                        icon: '',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        subMenu: [],
                    },
                ],
            },
            {
                key: 'results.broadsheet',
                path: `${RESULTS_PREFIX_PATH}/broadsheet`,
                title: 'Broad Sheet',
                translateKey: 'nav.resultsBroadsheet',
                icon: 'broadSheet',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [],
                subMenu: [],
            },
        ],
    },
]

export default navigationConfig
