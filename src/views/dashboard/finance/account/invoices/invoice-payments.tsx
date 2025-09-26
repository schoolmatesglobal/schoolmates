import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card } from '@/components/ui'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import InvoicePaymentsTable from './components/InvoicePaymentsTable'

const InvoicePayments = () => {
    const navigate = useNavigate()
    const handleBack = () => {
        navigate('/finance/account/invoices')
        // navigate(-1)
    }
    return (
        <div className="">
            <div className="min-h-[calc(80vh-80px)]">
                <Card>
                    <InvoicePaymentsTable />
                </Card>
            </div>

            <BottomStickyBar>
                <div className="flex items-center justify-between px-4 md:px-8">
                    <Button
                        className="ltr:mr-3 rtl:ml-3"
                        type="button"
                        variant="default"
                        icon={<TbArrowNarrowLeft />}
                        onClick={handleBack}
                    >
                        Back
                    </Button>
                    <div className="flex items-center">
                        {/* <Button
                                variant="solid"
                                type="submit"
                                className="w-fit md:min-w-[200px]"
                                // loading={registerPaymentPending}
                                // disabled={registerPaymentPending}
                            >
                                Register Payment
                            </Button> */}
                    </div>
                </div>
            </BottomStickyBar>
        </div>
    )
}

export default InvoicePayments
