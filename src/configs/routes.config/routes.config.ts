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
        // component: lazy(() => import('@/views/dashboard/Home')),
        component: lazy(() => import('@/views/dashboard/Home')),
        authority: [],
        authority2: [],
        authority3: [],
    },
    // Campus
    {
        key: 'school-setup.campus',
        path: 'school/school-setup/campus',
        component: lazy(
            () => import('@/views/dashboard/school/school-setup/campus'),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Campus',
                description: 'Campus management',
                contained: true,
            },
        },
    },
    {
        key: 'school-setup.campus.campus-create',
        path: 'school/school-setup/campus/campus-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/campus/campus-create'
                ),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Add Campus',
                description: 'Add new campus',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'school-setup.campus.campus-edit',
        path: 'school/school-setup/campus/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/campus/campus-edit'
                ),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Campus',
                description: 'Edit campus information',
                contained: true,
            },
            footer: false,
        },
    },
    // Department
    {
        key: 'school-setup.department',
        path: 'school/school-setup/department',
        component: lazy(
            () => import('@/views/dashboard/school/school-setup/department'),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Departments',
                description: 'Department settings',
                contained: true,
            },
        },
    },
    {
        key: 'school-setup.department.department-create',
        path: 'school/school-setup/department/department-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/department/department-create'
                ),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Add Department',
                description: 'Add new department',
                contained: true,
            },
        },
    },
    {
        key: 'school-setup.department.department-edit',
        path: 'school/school-setup/department/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/department/department-edit'
                ),
        ),
        authority: [SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Department',
                description: 'Edit department information',
                contained: true,
            },
        },
    },
    // Classes (Elementary only)
    {
        key: 'school-setup.classes',
        path: 'school/school-setup/classes',
        component: lazy(
            () => import('@/views/dashboard/school/school-setup/classes'),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY], // Removed PRESCHOOL
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Classes',
                description: 'Class settings',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'school-setup.classes.class-create',
        path: 'school/school-setup/classes/class-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/classes/class-create'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY], // Removed PRESCHOOL
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Class',
                description: 'Create class details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'school-setup.classes.class-edit',
        path: 'school/school-setup/classes/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/classes/class-edit'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY], // Removed PRESCHOOL
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Class',
                description: 'Update class details',
                contained: true,
            },
            footer: false,
        },
    },
    // Bank
    {
        key: 'account.bank',
        path: 'finance/account/bank',
        component: lazy(() => import('@/views/dashboard/finance/account/bank')),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Bank',
                description: 'Bank settings',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'account.bank.bank-create',
        path: 'finance/account/bank/bank-create',
        component: lazy(
            () => import('@/views/dashboard/finance/account/bank/bank-create'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Bank',
                description: 'Create bank details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'account.bank.bank-edit',
        path: 'finance/account/bank/:id',
        component: lazy(
            () => import('@/views/dashboard/finance/account/bank/bank-edit'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Bank',
                description: 'Update bank details',
                contained: true,
            },
            footer: false,
        },
    },
    // Fees
    {
        key: 'account.fees',
        path: 'finance/account/fees',
        component: lazy(() => import('@/views/dashboard/finance/account/fees')),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Fees',
                description: 'Fee management',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'account.fees.fee-create',
        path: 'finance/account/fees/fee-create',
        component: lazy(
            () => import('@/views/dashboard/finance/account/fees/fee-create'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Fee',
                description: 'Create fee details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'account.fees.fee-edit',
        path: 'finance/account/fees/fee-edit/:id',
        component: lazy(
            () => import('@/views/dashboard/finance/account/fees/fee-edit'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Fee',
                description: 'Update fee details',
                contained: true,
            },
            footer: false,
        },
    },
    // Invoices (Account authority)
    {
        key: 'account.invoices',
        path: 'finance/account/invoices',
        component: lazy(
            () => import('@/views/dashboard/finance/account/invoices'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Invoices',
                description: 'Invoice management',
                contained: true,
            },
            footer: true,
        },
    },
    // Students (Account authority)
    {
        key: 'people.students.account-students',
        path: 'people/students/students-account',
        component: lazy(
            () => import('@/views/dashboard/people/students/students-account'),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Students Account',
                description: 'Student account management',
                contained: true,
            },
            footer: true,
        },
    },
    // Invoice Create (Account authority)
    {
        key: 'people.students.account-students.invoice-create',
        path: 'people/students/students-account/invoice-create/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/people/students/students-account/invoice-create'
                ),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Invoice',
                description: 'Create student invoice',
                contained: true,
            },
            footer: false,
        },
    },

    // Invoice Edit
    {
        key: 'people.students.account-students.invoice-edit',
        path: 'people/students/students-account/invoice-edit/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/people/students/students-account/invoice-edit'
                ),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Invoice',
                description: 'Edit student invoice',
                contained: true,
            },
            footer: false,
        },
    },

    // Register Invoice Payment
    {
        key: 'account.invoices.register-payment',
        path: 'finance/account/invoices/register-payment/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/finance/account/invoices/register-payment'
                ),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Register Payment',
                description: 'Create payment for invoice',
                contained: true,
            },
            footer: false,
        },
    },
    // Edit Invoice Payment
    {
        key: 'account.invoices.edit-payment',
        path: 'finance/account/invoices/edit-payment/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/finance/account/invoices/edit-payment'
                ),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Payment',
                description: 'Edit payment for invoice',
                contained: true,
            },
            footer: false,
        },
    },
    // View Invoice Payments
    {
        key: 'account.invoices.invoice-payments',
        path: 'finance/account/invoices/invoice-payments/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/finance/account/invoices/invoice-payments'
                ),
        ),

        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Invoice Payments',
                description: 'View Invoice Payments Made',
                contained: true,
            },
            footer: false,
        },
    },
    // View Invoice
    {
        key: 'account.invoices.view-invoice',
        path: 'finance/account/invoices/view-invoice/:studentId',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/finance/account/invoices/view-invoice'
                ),
        ),
        authority: [ACCOUNT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'View Invoice',
                description: 'View Invoice Created',
                contained: true,
            },
            footer: false,
        },
    },
    // My Invoice
    {
        key: 'account.invoices.my-invoice',
        path: 'finance/account/invoices/my-invoice',
        component: lazy(
            () =>
                import('@/views/dashboard/finance/account/invoices/my-invoice'),
        ),
        authority: [STUDENT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'My Invoice',
                description: 'View Student Invoice',
                contained: true,
            },
            footer: false,
        },
    },
    // Preschools (Preschool only)
    {
        key: 'school-setup.preschools',
        path: 'school/school-setup/preschools',
        component: lazy(
            () => import('@/views/dashboard/school/school-setup/preschools'),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Preschools',
                description: 'Preschool settings',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'school-setup.preschools.preschool-create',
        path: 'school/school-setup/preschools/class-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/preschools/class-create'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Preschool',
                description: 'Create preschool details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'school-setup.preschools.preschool-edit',
        path: 'school/school-setup/preschools/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/school-setup/preschools/class-edit'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Preschool',
                description: 'Update preschool details',
                contained: true,
            },
            footer: false,
        },
    },
    // Academic Period
    {
        key: 'academic-setup.academic-period',
        path: `school/academic-setup/academic-period`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/academic-period'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Academic Period',
                description: 'Academic Period Settings',
                contained: true,
            },
            footer: true,
        },
    },
    // Academic Dates
    {
        key: 'academic-setup.academic-dates',
        path: `school/academic-setup/academic-dates`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/academic-dates'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Academic Dates',
                description: 'Academic Dates Settings',
                contained: true,
            },
            footer: true,
        },
    },
    // Director Of Studies
    {
        key: 'people.staffs.director-details',
        path: `people/staffs/director-details`,
        component: lazy(
            () => import('@/views/dashboard/people/staffs/director-details'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Director Of Studies',
                description: 'Director Of Studies Details',
                contained: true,
            },
            footer: true,
        },
    },
    // Staffs
    {
        key: 'people.staffs.staffs',
        path: `people/staffs/staffs`,
        component: lazy(() => import('@/views/dashboard/people/staffs/staffs')),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Staffs',
                description: 'Manage Staffs',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'people.staffs.staffs.staff-create',
        path: 'people/staffs/staffs/staff-create',
        component: lazy(
            () => import('@/views/dashboard/people/staffs/staffs/staff-create'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Staff',
                description: 'Create staff details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'people.staffs.staffs.staff-edit',
        path: 'people/staffs/staffs/:id',
        component: lazy(
            () => import('@/views/dashboard/people/staffs/staffs/staff-edit'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Staff',
                description: 'Update staff details',
                contained: true,
            },
            footer: false,
        },
    },
    // Staff Attendance
    {
        key: 'people.staffs.attendance',
        path: 'people/staffs/attendance',
        component: lazy(
            () => import('@/views/dashboard/people/staffs/attendance'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN, TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Staff Attendance',
                description: 'Manage daily staff attendance',
                contained: true,
            },
            footer: true,
        },
    },
    // Students
    {
        key: 'people.students.students',
        path: `people/students/students`,
        component: lazy(
            () => import('@/views/dashboard/people/students/students'),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN, TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Students',
                description: 'Manage Students',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'people.students.students.student-create',
        path: 'people/students/students/student-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/people/students/students/student-create'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN, TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Student',
                description: 'Create student details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'people.students.students.student-edit',
        path: 'people/students/students/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/people/students/students/student-edit'
                ),
        ),
        authority: [ADMIN, PRINCIPAL, SUPERADMIN, TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Student',
                description: 'Update student details',
                contained: true,
            },
            footer: false,
        },
    },
    // Subjects
    {
        key: 'academic-setup.subjects',
        path: 'school/academic-setup/subjects',
        component: lazy(
            () => import('@/views/dashboard/school/academic-setup/subjects'),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Subjects',
                description: 'Subjects settings',
                contained: true,
            },
            footer: true,
        },
    },
    // Assign Subjects
    {
        key: 'academic-setup.assign-subjects',
        path: 'school/academic-setup/assign-subjects',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/assign-subjects'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Assign Subjects',
                description: 'Assign subjects to classes',
                contained: true,
            },
            footer: true,
        },
    },
    // Assign Preschool Subjects
    {
        key: 'academic-setup.assign-preschool-subjects',
        path: 'school/academic-setup/assign-preschool-subjects',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/assign-preschool-subjects'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                // title: 'Assign Preschool Subjects',
                description: 'Assign subjects to preschool classes',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'academic-setup.subjects.subject-create',
        path: 'school/academic-setup/subjects/subject-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/subjects/subject-create'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Subject',
                description: 'Create subject details',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'academic-setup.subjects.subject-edit',
        path: 'school/academic-setup/subjects/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/subjects/subject-edit'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Subject',
                description: 'Update subject details',
                contained: true,
            },
            footer: false,
        },
    },
    // Preschool Subjects
    {
        key: 'academic-setup.preschool-subjects',
        path: 'school/academic-setup/preschool-subjects',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/preschool-subjects'
                ),
        ),
        authority: [SUPERADMIN, ADMIN, PRINCIPAL],
        authority2: [PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    // Score Settings
    {
        key: 'academic-setup.score-settings',
        path: `school/academic-setup/score-settings`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/score-settings'
                ),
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
    // Grading Settings
    {
        key: 'academic-setup.grading-settings',
        path: `school/academic-setup/grading-settings`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/grading-settings'
                ),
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
        key: 'academic-setup.grading-settings.grading-edit',
        path: `school/academic-setup/grading-settings/:id`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/grading-settings/grading-edit'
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
        key: 'academic-setup.grading-settings.grading-create',
        path: `school/academic-setup/grading-settings/grading-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/grading-settings/grading-create'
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
        key: 'academic-setup.sheet-settings',
        path: `school/academic-setup/sheet-settings`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/sheet-settings'
                ),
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
        key: 'academic-setup.grade-point',
        path: `school/academic-setup/grade-point`,
        component: lazy(
            () => import('@/views/dashboard/school/academic-setup/grade-point'),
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
        key: 'academic-setup.grade-point.grade-point-edit',
        path: `school/academic-setup/grade-point/:id`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/grade-point/edit'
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
        key: 'academic-setup.grade-point.grade-point-create',
        path: `school/academic-setup/grade-point/grade-point-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/grade-point/create'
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

    // Extra curricular
    {
        key: 'academic-setup.extra-curricular',
        path: `school/academic-setup/extra-curricular`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/extra-curricular'
                ),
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
        key: 'academic-setup.extra-curricular.extra-curricular-create',
        path: `school/academic-setup/extra-curricular/extra-curricular-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/extra-curricular/extra-curricular-create'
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
    // {
    //     key: 'results.skills',
    //     path: `results/skills`,
    //     component: lazy(() => import('@/views/dashboard/results/skills')),
    //     authority: [ADMIN, PRINCIPAL, SUPERADMIN],
    //     authority2: [ELEMENTARY, PRESCHOOL],
    //     authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    //     meta: {
    //         header: {
    //             title: 'Skills',
    //             description: 'Create skills details',
    //             contained: true,
    //         },
    //         footer: true,
    //     },
    // },

    // {
    //     key: 'results.skills-create',
    //     path: `results/skills-create`,
    //     component: lazy(
    //         () => import('@/views/dashboard/results/skills/skills-create'),
    //     ),
    //     authority: [ADMIN, PRINCIPAL, SUPERADMIN],
    //     authority2: [ELEMENTARY, PRESCHOOL],
    //     authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    //     meta: {
    //         header: {
    //             title: 'Create Skill Type',
    //             description: 'Create Skill Type',
    //             contained: true,
    //         },
    //         footer: false,
    //     },
    // },

    // {
    //     key: 'results.skills-edit',
    //     path: `results/skills/:id`,
    //     component: lazy(
    //         () => import('@/views/dashboard/results/skills/skills-edit'),
    //     ),
    //     authority: [ADMIN, PRINCIPAL, SUPERADMIN],
    //     authority2: [ELEMENTARY, PRESCHOOL],
    //     authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    //     meta: {
    //         header: {
    //             title: 'Edit Skill Type',
    //             description: 'Edit Skill Type',
    //             contained: true,
    //         },
    //         footer: false,
    //     },
    // },

    // Reports
    {
        key: 'academic-setup.reports',
        path: `school/academic-setup/reports`,
        component: lazy(
            () => import('@/views/dashboard/school/academic-setup/reports'),
        ),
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
        key: 'academic-setup.reports.reports-create',
        path: `school/academic-setup/reports/reports-create`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/reports/reports-create'
                ),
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
        key: 'academic-setup.reports.reports-edit',
        path: `school/academic-setup/reports/:id`,
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/reports/reports-edit'
                ),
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

    // Comments
    {
        key: 'academic-setup.comments',
        path: 'school/academic-setup/comments',
        component: lazy(
            () => import('@/views/dashboard/school/academic-setup/comments'),
        ),
        authority: [PRINCIPAL],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Comments',
                description: 'Principal comments management',
                contained: true,
            },
            footer: true,
        },
    },
    {
        key: 'academic-setup.comments.comment-create',
        path: 'school/academic-setup/comments/comment-create',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/comments/comment-create'
                ),
        ),
        authority: [PRINCIPAL],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Comment',
                description: 'Create new comment',
                contained: true,
            },
            footer: false,
        },
    },
    {
        key: 'academic-setup.comments.comment-edit',
        path: 'school/academic-setup/comments/:id',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/school/academic-setup/comments/comment-edit'
                ),
        ),
        authority: [PRINCIPAL],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Edit Comment',
                description: 'Update comment details',
                contained: true,
            },
            footer: false,
        },
    },

    // Compute
    {
        key: 'results.compute',
        path: `academic-works/results/compute`,
        component: lazy(
            () => import('@/views/dashboard/academic-works/results/compute'),
        ),
        authority: [TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    // View
    {
        key: 'results.view',
        path: `academic-works/results/view`,
        component: lazy(
            () => import('@/views/dashboard/academic-works/results/view'),
        ),
        authority: [ADMIN, TEACHER, PRINCIPAL, SUPERADMIN, STUDENT],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    // Broadsheet
    {
        key: 'results.broadsheet',
        path: 'academic-works/results/broadsheet',
        component: lazy(
            () => import('@/views/dashboard/academic-works/results/broadsheet'),
        ),
        authority: [ADMIN, TEACHER, PRINCIPAL, SUPERADMIN],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
    },
    // Assignment Create
    {
        key: 'assignment.create',
        path: 'academic-works/assignment/create',
        component: lazy(
            () => import('@/views/dashboard/academic-works/assignment/create'),
        ),
        authority: [TEACHER],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Assignment',
                description: 'Create Assignment',
                contained: true,
            },
            footer: true,
        },
    },
    // Assignment Submissions
    {
        key: 'assignment.submissions',
        path: 'academic-works/assignment/submissions',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/academic-works/assignment/submissions'
                ),
        ),
        authority: [TEACHER],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Submissions',
                description: 'Assignment Submissions',
                contained: true,
            },
            footer: true,
        },
    },
    // Assignment Results
    {
        key: 'assignment.results',
        path: 'academic-works/assignment/results',
        component: lazy(
            () => import('@/views/dashboard/academic-works/assignment/results'),
        ),
        authority: [TEACHER, STUDENT],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Results',
                description: 'Assignment Results',
                contained: true,
            },
            footer: true,
        },
    },
    // Assignment Performance
    {
        key: 'assignment.performance',
        path: 'academic-works/assignment/performance',
        component: lazy(
            () =>
                import(
                    '@/views/dashboard/academic-works/assignment/performance'
                ),
        ),
        authority: [TEACHER, STUDENT],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Performance',
                description: 'Assignment Performance',
                contained: true,
            },
            footer: true,
        },
    },
    // Assignment Questions
    {
        key: 'assignment.questions',
        path: 'academic-works/assignment/questions',
        component: lazy(
            () =>
                import('@/views/dashboard/academic-works/assignment/questions'),
        ),
        authority: [STUDENT],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Questions',
                description: 'Assignment Questions',
                contained: true,
            },
            footer: true,
        },
    },
    // Cbt Create
    {
        key: 'cbt.create',
        path: 'academic-works/cbt/create',
        component: lazy(
            () => import('@/views/dashboard/academic-works/cbt/create'),
        ),
        authority: [TEACHER],
        authority2: [ELEMENTARY],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create CBT',
                description: 'Create CBT',
                contained: true,
            },
            footer: true,
        },
    },
    // Lesson Note
    {
        key: 'lesson-note.create',
        path: 'academic-works/lesson-note/create',
        component: lazy(
            () => import('@/views/dashboard/academic-works/lesson-note/create'),
        ),
        authority: [TEACHER],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'Create Lesson Note',
                description: 'Create Lesson Note',
                contained: true,
            },
            footer: true,
        },
    },
    // Lesson Note View
    {
        key: 'lesson-note.view',
        path: 'academic-works/lesson-note/view',
        component: lazy(
            () => import('@/views/dashboard/academic-works/lesson-note/view'),
        ),
        authority: [ADMIN, PRINCIPAL],
        authority2: [ELEMENTARY, PRESCHOOL],
        authority3: [ENTERPRISEPLAN, PREMIUMPLAN, STANDARDPLAN, STARTERPLAN],
        meta: {
            header: {
                title: 'View Lesson Note',
                description: 'View Lesson Note',
                contained: true,
            },
            footer: true,
        },
    },
    // Profile
    {
        key: 'profile',
        path: '/profile',
        component: lazy(() => import('@/views/dashboard/profile')),
        authority: [],
        authority2: [],
        authority3: [],
        meta: {
            header: {
                title: 'Profile',
                description: 'Manage your profile',
                contained: true,
            },
            footer: false,
        },
    },
    ...othersRoute,
]
