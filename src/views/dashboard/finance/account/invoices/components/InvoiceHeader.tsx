import { TagComp } from '@/components/my_components/TagComp'
import { Button, Skeleton } from '@/components/ui'
import { HiDownload, HiPrinter } from 'react-icons/hi'

interface Props {
    handlePrint: () => void
    handlePrintPDF: () => void
    loading: boolean
    allLoading: boolean
    // eslint-disable-next-line
    payment?: any
    paymentStatus?: string
}

const InvoiceHeader = ({
    handlePrint,
    handlePrintPDF,
    loading = false,
    allLoading,
    // payment,
    paymentStatus,
}: Props) => {
    return (
        <div className="pt-3 pb-3 md:pt-3 md:pb-5 border-b">
            <div className="flex flex-col space-y-[20px] md:space-y-0 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-[10px] md:space-x-[15px]">
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiDownload />}
                        loading={loading}
                        onClick={() => handlePrint()}
                    >
                        Save
                    </Button>
                    <Button
                        size="md"
                        variant="solid"
                        icon={<HiPrinter />}
                        loading={loading}
                        onClick={() => handlePrintPDF()}
                    >
                        Print
                    </Button>
                </div>

                {allLoading ? (
                    <Skeleton width={120} height={20} />
                ) : (
                    <div className="">
                        <TagComp
                            value={paymentStatus}
                            state={
                                paymentStatus === 'Fully Paid'
                                    ? 'Success'
                                    : paymentStatus === 'Partly Paid'
                                      ? 'Warning'
                                      : 'Error'
                            }
                        />
                    </div>
                    // <span value={`Not Computed`} state="Error" />
                )}
            </div>
        </div>
    )
}

export default InvoiceHeader
