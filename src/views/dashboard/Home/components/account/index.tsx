import { Card } from '@/components/ui'
import {
    FaChalkboardTeacher,
    FaChartLine,
    FaMoneyBillWave,
    FaPercentage,
    FaReceipt,
    FaUsers,
    FaUserTie,
    FaWallet,
} from 'react-icons/fa'
import { MdAccountBalanceWallet } from 'react-icons/md'
import { useHome } from '../../util/useHome'
import FinancialCard from '../FinancialCard'
import ReportChart from '../reportChart'
import StaffCard from '../StaffCard'
import ProfileCard from './profileCard'

const AccountHome = () => {
    const {
        getSchoolPopulation: {
            data: schoolPopulation,
            isLoading: isLoadingPopulation,
        },
        getAllExpectedIncome: {
            data: expectedIncome,
            isLoading: isLoadingExpectedIncome,
        },
        getAllReceivedIncome: {
            data: receivedIncome,
            isLoading: isLoadingReceivedIncome,
        },
        getAllAccountBalances: {
            data: accountBalances,
            isLoading: isLoadingAccountBalances,
        },
        getAllDiscounts: { data: discounts, isLoading: isLoadingDiscounts },
        getAllOutstanding: {
            data: outstanding,
            isLoading: isLoadingOutstanding,
        },
        getAllExpenses: { data: expenses, isLoading: isLoadingExpenses },
    } = useHome()

    const allLoading =
        isLoadingPopulation ||
        isLoadingExpectedIncome ||
        isLoadingReceivedIncome ||
        isLoadingAccountBalances ||
        isLoadingDiscounts ||
        isLoadingOutstanding ||
        isLoadingExpenses

    console.log({
        expectedIncome,
        receivedIncome,
        accountBalances,
        discounts,
        expenses,
    })

    return (
        <div className="flex flex-col gap-4">
            <ProfileCard />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 min-h-[250px]">
                <Card className="h-full p-2 lg:p-4">
                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                            Financial Overview
                        </h3>
                        <p className="text-slate-600 dark:text-slate-400 text-sm">
                            Track income, expenses, and financial performance
                            metrics
                        </p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-[20px]">
                        {/* Account Balances */}
                        <FinancialCard
                            title="Account Balances"
                            description="Current account totals"
                            value={accountBalances || 0}
                            Icon={<FaChartLine className="text-sm" />}
                            className="from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-700 text-purple-700 dark:text-purple-300 [&>div:first-child>div:first-child]:bg-purple-500 [&>div:last-child>p]:text-purple-800 [&>div:last-child>p]:dark:text-purple-200 [&>div:first-child>div:last-child>p:last-child]:text-purple-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-purple-400"
                        />

                        {/* Received Income */}
                        <FinancialCard
                            title="Received Income"
                            description="Actual revenue collected"
                            value={receivedIncome || 0}
                            Icon={<FaWallet className="text-sm" />}
                            className="from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 [&>div:first-child>div:first-child]:bg-blue-500 [&>div:last-child>p]:text-blue-800 [&>div:last-child>p]:dark:text-blue-200 [&>div:first-child>div:last-child>p:last-child]:text-blue-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-blue-400"
                        />

                        {/* Expected Income */}
                        <FinancialCard
                            title="Expected Income"
                            description="Total projected revenue"
                            value={expectedIncome || 0}
                            Icon={<FaMoneyBillWave className="text-sm" />}
                            className="from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-700 text-green-700 dark:text-green-300 [&>div:first-child>div:first-child]:bg-green-500 [&>div:last-child>p]:text-green-800 [&>div:last-child>p]:dark:text-green-200 [&>div:first-child>div:last-child>p:last-child]:text-green-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-green-400"
                        />

                        {/* Expenses */}
                        <FinancialCard
                            title="Total Expenses"
                            description="All business expenses"
                            value={expenses || 0}
                            Icon={<FaReceipt className="text-sm" />}
                            className="from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 [&>div:first-child>div:first-child]:bg-red-500 [&>div:last-child>p]:text-red-800 [&>div:last-child>p]:dark:text-red-200 [&>div:first-child>div:last-child>p:last-child]:text-red-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-red-400"
                        />

                        {/* Discounts */}
                        <FinancialCard
                            title="Total Discounts"
                            description="Discounts given to customers"
                            value={discounts || 0}
                            Icon={<FaPercentage className="text-sm" />}
                            className="from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-700 text-orange-700 dark:text-orange-300 [&>div:first-child>div:first-child]:bg-orange-500 [&>div:last-child>p]:text-orange-800 [&>div:last-child>p]:dark:text-orange-200 [&>div:first-child>div:last-child>p:last-child]:text-orange-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-orange-400"
                        />

                        {/* Outstanding */}
                        <FinancialCard
                            title="Total Outstanding"
                            description="Outstanding payments"
                            value={outstanding?.toFixed(2) || 0}
                            Icon={
                                <MdAccountBalanceWallet className="text-sm" />
                            }
                            className="from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-700 text-yellow-700 dark:text-yellow-300 [&>div:first-child>div:first-child]:bg-yellow-500 [&>div:last-child>p]:text-yellow-800 [&>div:last-child>p]:dark:text-yellow-200 [&>div:first-child>div:last-child>p:last-child]:text-yellow-600 [&>div:first-child>div:last-child>p:last-child]:dark:text-yellow-400"
                        />
                    </div>
                </Card>
                <div className="flex flex-col space-y-[20px]">
                    <Card className="p-2 lg:p-4 bg-white">
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                                Staff Overview
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm">
                                View staff distribution and personnel metrics
                            </p>
                        </div>
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                            {/* Total Staffs */}
                            <StaffCard
                                title="Total Staffs"
                                className="from-blue-500 to-blue-600"
                                value={
                                    Number(schoolPopulation?.staffs?.total) || 0
                                }
                                Icon={<FaUsers className="text-xl" />}
                            />

                            {/* Teachers */}
                            <StaffCard
                                title="Teaching Staffs"
                                className="from-green-500 to-green-600"
                                value={
                                    Number(schoolPopulation?.teachers?.total) ||
                                    0
                                }
                                Icon={
                                    <FaChalkboardTeacher className="text-xl" />
                                }
                            />

                            {/* Non-Teaching Staff */}
                            <StaffCard
                                title="Non-Teaching Staffs"
                                className="from-purple-500 to-purple-600"
                                value={
                                    (Number(schoolPopulation?.staffs?.total) ||
                                        0) -
                                    (Number(
                                        schoolPopulation?.teachers?.total,
                                    ) || 0)
                                }
                                Icon={<FaUserTie className="text-xl" />}
                            />
                        </div>
                    </Card>
                    <Card className="p-2 lg:p-4 h-full">
                        <ReportChart
                            loading={allLoading}
                            data={schoolPopulation}
                        />
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default AccountHome
