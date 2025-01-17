import { SearchResult } from '@/components/template/Search'
import { RESULTS_PREFIX_PATH } from '@/constants/route.constant'

export const notificationListData = [
    // {
    //     id: 'e55adc24-1803-4ffd-b653-09be273f8df5',
    //     target: 'Jeremiah Minsk',
    //     description: 'mentioned your in comment.',
    //     date: '2 minutes ago',
    //     image: 'thumb-2.jpg',
    //     type: 0,
    //     location: '',
    //     locationLabel: '',
    //     status: '',
    //     readed: true,
    // },
    // {
    //     id: 'b06ca3f5-8fb0-4979-a016-30dfe63e8fd6',
    //     target: 'Max Alexander',
    //     description: 'invited you to new project.',
    //     date: '10 minutes ago',
    //     image: 'thumb-3.jpg',
    //     type: 0,
    //     location: '',
    //     locationLabel: '',
    //     status: '',
    //     readed: false,
    // },
    // {
    //     id: 'f644235d-dffc-4f17-883f-1ada117ff2c9',
    //     target: '',
    //     description: 'Please submit your daily report.',
    //     date: '3 hours ago',
    //     image: '',
    //     type: 1,
    //     location: '',
    //     locationLabel: '',
    //     status: '',
    //     readed: false,
    // },
    {
        id: '2152cd09-413a-44be-9d5a-b2b820c6a661',
        target: 'Mrs. Shannon Obi',
        description: 'sent a communication chat',
        date: '4 hours ago',
        image: 'thumb-4.jpg',
        type: 0,
        location: '',
        locationLabel: '',
        status: '',
        readed: false,
    },
    {
        id: '8ca04d2c-0262-417b-8a3d-4ade49939059',
        target: '',
        description: 'Your payment request failed',
        date: '2 days ago',
        image: '',
        type: 2,
        location: '',
        locationLabel: '',
        status: 'failed',
        readed: false,
    },

    {
        id: '8dd23dfd-a79b-40ad-b4e9-7e70a148d5b6',
        target: '',
        description: 'Your account has been approved.',
        date: '4 minutes ago',
        image: '4 days ago',
        type: 2,
        location: '',
        locationLabel: '',
        status: 'succeed',
        readed: true,
    },
]

export const searchQueryPoolData = [
    {
        key: 'results.settings',
        path: `${RESULTS_PREFIX_PATH}/settings`,
        title: 'Result Settings',
        icon: 'resultSettings',
        category: 'Results',
        categoryTitle: 'Result Settings',
    },
    {
        key: 'results.action.view',
        path: `${RESULTS_PREFIX_PATH}/action/view`,
        title: 'View',
        icon: 'resultAction',
        category: 'Results',
        categoryTitle: 'Result View',
    },
    {
        key: 'results.broadsheet',
        path: `${RESULTS_PREFIX_PATH}/broadsheet`,
        title: 'Broad Sheet',
        icon: 'broadSheet',
        category: 'Results',
        categoryTitle: 'broadSheet',
    },
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        icon: 'home',
        category: 'Home',
        categoryTitle: 'Home Page',
    },
]
// export const searchQueryPoolDatap = [
//     {
//         key: 'results.action.preview',
//         path: `${RESULTS_PREFIX_PATH}/action/pre-view`,
//         title: 'PreSchool Result View',
//         icon: 'resultAction',
//         category: 'Results',
//         categoryTitle: 'PreSchool Result View',
//     },
//     {
//         key: 'results.broadsheet',
//         path: `${RESULTS_PREFIX_PATH}/broadsheet`,
//         title: 'Broad Sheet',
//         icon: 'broadSheet',
//         category: 'Results',
//         categoryTitle: 'broadSheet',
//     },
//     {
//         key: 'home',
//         path: '/home',
//         title: 'Home',
//         icon: 'home',
//         category: 'Home',
//         categoryTitle: 'Home Page',
//     },
// ]
export const searchQueryPoolData2 = [
    {
        key: 'results.action.compute',
        path: `${RESULTS_PREFIX_PATH}/action/compute`,
        title: 'Compute',
        icon: 'resultAction',
        category: 'Results',
        categoryTitle: 'Result Compute',
    },
    {
        key: 'results.action.view',
        path: `${RESULTS_PREFIX_PATH}/action/view`,
        title: 'View',
        icon: 'resultAction',
        category: 'Results',
        categoryTitle: 'Result View',
    },
    {
        key: 'results.broadsheet',
        path: `${RESULTS_PREFIX_PATH}/broadsheet`,
        title: 'Broad Sheet',
        icon: 'broadSheet',
        category: 'Results',
        categoryTitle: 'broadSheet',
    },
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        icon: 'home',
        category: 'Home',
        categoryTitle: 'Home Page',
    },
]
// export const searchQueryPoolData2p = [
//     {
//         key: 'results.action.precompute',
//         path: `${RESULTS_PREFIX_PATH}/action/pre-compute`,
//         title: 'PreSchool Result Compute',
//         icon: 'resultAction',
//         category: 'Results',
//         categoryTitle: 'PreSchool Compute',
//     },
//     {
//         key: 'results.action.preview',
//         path: `${RESULTS_PREFIX_PATH}/action/pre-view`,
//         title: 'PreSchool Result View',
//         icon: 'resultAction',
//         category: 'Results',
//         categoryTitle: 'PreSchool Result View',
//     },
//     {
//         key: 'results.broadsheet',
//         path: `${RESULTS_PREFIX_PATH}/broadsheet`,
//         title: 'Broad Sheet',
//         icon: 'broadSheet',
//         category: 'Results',
//         categoryTitle: 'broadSheet',
//     },
//     {
//         key: 'home',
//         path: '/home',
//         title: 'Home',
//         icon: 'home',
//         category: 'Home',
//         categoryTitle: 'Home Page',
//     },
// ]
export const searchQueryPoolData3 = [
    {
        key: 'results.action.view',
        path: `${RESULTS_PREFIX_PATH}/action/view`,
        title: 'View',
        icon: 'resultAction',
        category: 'Results',
        categoryTitle: 'Result View',
    },
    {
        key: 'home',
        path: '/home',
        title: 'Home',
        icon: 'home',
        category: 'Home',
        categoryTitle: 'Home Page',
    },
]
// export const searchQueryPoolData3p = [
//     {
//         key: 'results.action.preview',
//         path: `${RESULTS_PREFIX_PATH}/action/pre-view`,
//         title: 'PreSchool Result View',
//         icon: 'resultAction',
//         category: 'Results',
//         categoryTitle: 'PreSchool Result View',
//     },
//     {
//         key: 'home',
//         path: '/home',
//         title: 'Home',
//         icon: 'home',
//         category: 'Home',
//         categoryTitle: 'Home Page',
//     },
// ]

////////////////////////////////////

export const recommendedSearch: SearchResult[] = [
    {
        title: 'Recommended',
        data: [
            {
                key: 'results.settings',
                path: `${RESULTS_PREFIX_PATH}/settings`,
                title: 'Result Settings',
                icon: 'resultSettings',
                category: 'Results',
                categoryTitle: 'Result Settings',
            },
        ],
    },
]
// export const recommendedSearchp: SearchResult[] = [
//     {
//         title: 'Recommended',
//         data: [
//             {
//                 key: 'results.broadsheet',
//                 path: `${RESULTS_PREFIX_PATH}/broadsheet`,
//                 title: 'Broad Sheet',
//                 icon: 'broadSheet',
//                 category: 'Results',
//                 categoryTitle: 'Broad Sheet',
//             },
//         ],
//     },
// ]

export const recommendedSearch2: SearchResult[] = [
    {
        title: 'Recommended',
        data: [
            {
                key: 'results.action.compute',
                path: `${RESULTS_PREFIX_PATH}/action/compute`,
                title: 'Compute',
                icon: 'resultAction',
                category: 'Results',
                categoryTitle: 'Compute',
            },
        ],
    },
]
// export const recommendedSearch2p: SearchResult[] = [
//     {
//         title: 'Recommended',
//         data: [
//             {
//                 key: 'results.action.precompute',
//                 path: `${RESULTS_PREFIX_PATH}/action/pre-compute`,
//                 title: 'PreSchool Compute',
//                 icon: 'resultAction',
//                 category: 'Results',
//                 categoryTitle: 'PreSchool Compute',
//             },
//         ],
//     },
// ]
export const recommendedSearch3: SearchResult[] = [
    {
        title: 'Recommended',
        data: [
            {
                key: 'results.action.view',
                path: `${RESULTS_PREFIX_PATH}/action/view`,
                title: 'View Results',
                icon: 'resultAction',
                category: 'Results',
                categoryTitle: 'View Results',
            },
        ],
    },
]
// export const recommendedSearch3p: SearchResult[] = [
//     {
//         title: 'Recommended',
//         data: [
//             {
//                 key: 'results.action.preview',
//                 path: `${RESULTS_PREFIX_PATH}/action/pre-view`,
//                 title: 'PreSchool Result View',
//                 icon: 'resultAction',
//                 category: 'Results',
//                 categoryTitle: 'PreSchool Result View',
//             },
//         ],
//     },
// ]
