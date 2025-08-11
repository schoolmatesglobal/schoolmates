import { Button, DatePicker } from '@/components/ui'
import dayjs from 'dayjs'
import { MdToday } from 'react-icons/md'
import { TbChevronLeft, TbChevronRight, } from 'react-icons/tb'

interface AttendanceActionsProps {
    selectedDate: Date
    setSelectedDate: (date: Date) => void
    onRefresh?: () => void
    activeTab: string
}

const AttendanceActions = ({
    selectedDate,
    setSelectedDate,
    // onRefresh,
    activeTab,
}: AttendanceActionsProps) => {
    const handleDateChange = (date: Date | null) => {
        if (date) {
            setSelectedDate(date)
        }
    }

    const setToday = () => {
        setSelectedDate(new Date())
    }

    // const goToPreviousDay = () => {
    //     const previousDay = dayjs(selectedDate).subtract(1, 'day').toDate()
    //     setSelectedDate(previousDay)
    // }

    // const goToNextDay = () => {
        
    //     const nextDay = dayjs(selectedDate).add(1, 'day').toDate()
    //     setSelectedDate(nextDay)
    // }

    const isToday = dayjs(selectedDate).isSame(dayjs(), 'day')
    // const isFutureDate = dayjs(selectedDate).isAfter(dayjs(), 'day')

    return (
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="flex items-center gap-2">
                {activeTab === 'input' ? (
                    <>
                        <Button
                            variant="plain"
                            size="sm"
                            icon={<TbChevronLeft />}
                            className='bg-gray-100 rounded-full'
                            onClick={() => {
                                const prevDate = dayjs(selectedDate)
                                    .subtract(1, 'day')
                                    .toDate()
                                setSelectedDate(prevDate)
                            }}
                        />
                        <DatePicker
                            value={selectedDate}
                            inputFormat="DD-MM-YYYY"
                            placeholder="Select date"
                            className="w-40"
                            maxDate={new Date()}
                            onChange={handleDateChange}
                        />
                        <Button
                            variant="plain"
                            className='bg-gray-100 rounded-full'
                            size="sm"
                            icon={<TbChevronRight />}
                            disabled={isToday}
                            onClick={() => {
                                const nextDate = dayjs(selectedDate)
                                    .add(1, 'day')
                                    .toDate()
                                setSelectedDate(nextDate)
                            }}
                        />
                    </>
                ) : (
                    <DatePicker
                        value={selectedDate}
                        inputFormat="MM-YYYY"
                        placeholder="Select month"
                        className="w-40"
                        // picker="month"
                        onChange={handleDateChange}
                    />
                )}
            </div>
            {activeTab === 'input' && (
                <Button
                    variant="solid"
                    size="sm"
                    icon={<MdToday />}
                    disabled={isToday}
                    onClick={setToday}
                >
                    Today
                </Button>
            )}
        </div>
    )
}

export default AttendanceActions
