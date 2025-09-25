import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Spinner } from '@/components/ui'
import { toSentenceCase } from '@/utils/logics'
import { useDesignation } from '@/utils/useDesignation'
import dayjs from 'dayjs'
import advancedFormat from 'dayjs/plugin/advancedFormat'
import html2canvas from 'html2canvas-pro'
import { useRef, useState } from 'react'
import { TbArrowNarrowLeft } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { useReactToPrint } from 'react-to-print'
import Block from './components/InvoiceBlock'
import InvoiceHeader from './components/InvoiceHeader'
import Heading from './components/InvoiceHeading'
import InvoiceSchoolHeader from './components/InvoiceSchoolHeader'
import Title from './components/InvoiceTitle'
import {
    checkPaymentStatus,
    formatNumberWithCommas,
} from './util/invoiceConstants'
import { useInvoices } from './util/useInvoices'

dayjs.extend(advancedFormat)

const ViewInvoice = () => {
    const navigate = useNavigate()

    const { isStudent, user } = useDesignation()

    // const { studentId: stId } = useParams<{ studentId: string }>()

    const studentId = user?.id as string

    const [loading, setLoading] = useState(false)

    const {
        getPayments: { data: paymentsData, isLoading: loadingPayments },
        getInvoices: { data: invoices, isLoading: loadingInvoices },
        getBanks: { data: allBanks, isLoading: loadingBanks },
    } = useInvoices()

    const contentRef = useRef<HTMLDivElement>(null) // Reference for the content to print

    const allLoading = loadingPayments || loadingInvoices || loadingBanks

    const invoiceList = invoices?.invoiceList || []

    // const invoice = invoices?.filteredInvoice(studentId || '')
    const invoice = invoiceList?.find(
        (invoice) => Number(invoice.student_id) === Number(studentId),
    )
    const payment = paymentsData?.find(
        (payment) => Number(payment.student_id) === Number(studentId),
    )

    const generateFilename = () => {
        const fullName = (invoice?.fullname || '')
            .replace(/\s+/g, '-')
            .toUpperCase()
        const term = (invoice?.term || 'Term').replace(/\s+/g, '-')
        let session = (invoice?.session || 'Session').replace(
            /\s*[/_\s]+\s*/g,
            '-',
        )
        const namePart = fullName.replace(/[^A-Z0-9-_]/g, '')
        const termSan = term.replace(/[^A-Za-z0-9-]/g, '')
        session = session.replace(/[^0-9-]/g, '')
        let filename = `Invoice_${namePart}_${termSan}_${session}`
        filename = filename.replace(/_{2,}/g, '_').replace(/-{2,}/g, '-')
        filename = filename.replace(/^[_-]+|[_-]+$/g, '')
        if (!filename) filename = 'Invoice'
        return filename
    }
    const handlePrint = async () => {
        if (contentRef.current) {
            setLoading(true)
            const images = contentRef.current.querySelectorAll('img')
            await Promise.all(
                Array.from(images).map((img) => {
                    if (img.complete) return Promise.resolve()
                    return new Promise((resolve) => {
                        img.onload = img.onerror = resolve
                    })
                }),
            )
            const filename = generateFilename()
            const canvas = await html2canvas(contentRef.current, {
                useCORS: true,
            })
            const image = canvas.toDataURL('image/png')
            const link = document.createElement('a')
            link.href = image
            link.download = `${filename}.png`
            link.click()
            setLoading(false)
        }
    }

    const handlePrintPDF = useReactToPrint({
        contentRef,
        documentTitle: generateFilename(),
        onBeforePrint: () => {
            setLoading(true)
            return Promise.resolve()
        },
        onAfterPrint: () => {
            setLoading(false)
        },
        onPrintError: () => {
            setLoading(false)
        },
    })

    // Memoized function to get payment details

    // Scroll handlers for left/right buttons
    const scrollResultDiv = (direction: 'left' | 'right') => {
        const resultDiv = document.getElementById('result-div')
        if (!resultDiv) return
        if (direction === 'left') {
            resultDiv.scrollLeft = 0
        } else {
            resultDiv.scrollLeft = resultDiv.scrollWidth
        }
    }

    const handleBack = () => {
        navigate('/finance/account/invoices')
    }

    const paymentStatus = checkPaymentStatus(
        payment?.amount_paid || 0,
        payment?.total_amount || 0,
    )

    const totalAmount = invoice?.total_amount || 0

    const outstandingAmount =
        Number(invoice?.total_amount) - Number(payment?.amount_paid)

    console.log({
        paymentsData,
        invoices,
        invoice,
        studentId,
        payment,
        allBanks,
        user,
        invoiceList,
    })

    return (
        // <div className="min-h-[calc(80vh-80px)]">
        <div className="">
            <div className="min-h-[calc(80vh-80px)]">
                <Card
                    header={{
                        content: (
                            <InvoiceHeader
                                handlePrint={handlePrint}
                                handlePrintPDF={handlePrintPDF}
                                loading={loading}
                                allLoading={allLoading}
                                payment={payment}
                                paymentStatus={paymentStatus}
                            />
                        ),
                        bordered: false,
                    }}
                >
                    <div className="pb-[30px] pt-[20px]">
                        <div className="relative w-full">
                            {/* Scroll buttons */}
                            {!allLoading && (
                                <div className="flex gap-2 absolute right-2 top-[-36px] z-10">
                                    <div
                                        className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow border border-gray-300 flex items-center justify-center"
                                        title="Scroll left"
                                        onClick={() => scrollResultDiv('left')}
                                    >
                                        {/* Left chevron icon */}
                                        <svg
                                            width="20"
                                            height="20"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M15 19l-7-7 7-7"
                                            />
                                        </svg>
                                    </div>
                                    <div
                                        className="cursor-pointer bg-gray-200 hover:bg-gray-300 rounded-full p-2 shadow border border-gray-300 flex items-center justify-center"
                                        title="Scroll right"
                                        onClick={() => scrollResultDiv('right')}
                                    >
                                        {/* Right chevron icon */}
                                        <svg
                                            width="20"
                                            height="20"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            )}
                            {/* Invoice body */}
                            {!allLoading && (
                                <div
                                    id="result-div"
                                    className="overflow-x-auto overflow-y-hidden  scrollbar-track-slate-200 scrollbar-thumb-slate-600 scrollbar"
                                >
                                    {isStudent && !invoice?.invoice_no ? (
                                        <div className="w-full flex min-h-[50vh] md:min-h-[70vh] my-auto justify-center items-center">
                                            <div className="flex flex-col items-center space-y-3">
                                                <img
                                                    src="/img/others/404.png"
                                                    className="h-[100px] md:h-[150px] w-fit object-contain"
                                                />
                                                <p className="text-[16px] md:text-[20px] font-bold">
                                                    No invoice available
                                                </p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div
                                            ref={contentRef}
                                            className="min-w-[1250px] p-[10px]"
                                        >
                                            <div className="border border-black">
                                                {/* Invoice header */}
                                                <InvoiceSchoolHeader
                                                    user={user}
                                                    paymentStatus={
                                                        paymentStatus
                                                    }
                                                />
                                                {/* Header */}
                                                <>
                                                    {/* section heading */}
                                                    <div className="w-full border border-black flex justify-center py-2 bg-blue-200/20">
                                                        <Heading
                                                            text={`${invoice?.term} INVOICE`}
                                                        />
                                                    </div>

                                                    {/* Row 1 */}
                                                    <div className="w-full grid grid-cols-12">
                                                        <Block
                                                            title="ADMISSION NUMBER"
                                                            value={
                                                                invoice?.admission_number
                                                                    ? invoice?.admission_number
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="CLASS"
                                                            value={
                                                                invoice?.class
                                                                    ? toSentenceCase(
                                                                          invoice?.class,
                                                                      )
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="SESSION"
                                                            value={
                                                                invoice?.session
                                                                    ? invoice?.session
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="TERM"
                                                            value={
                                                                invoice?.term
                                                                    ? invoice?.term?.split(
                                                                          ' ',
                                                                      )[0]
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="CAMPUS"
                                                            value={
                                                                invoice?.term
                                                                    ? invoice?.campus
                                                                    : '---'
                                                            }
                                                            className="col-span-4"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                    </div>
                                                    {/* Row 2*/}
                                                    <div className="w-full grid grid-cols-12">
                                                        <Block
                                                            title="INVOICE NO."
                                                            value={
                                                                invoice?.invoice_no
                                                                    ? invoice?.invoice_no
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="INVOICE TO"
                                                            value={
                                                                invoice?.fullname
                                                                    ? invoice?.fullname
                                                                    : '---'
                                                            }
                                                            className="col-span-4"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="DUE DATE"
                                                            value={
                                                                invoice?.due_date
                                                                    ? invoice?.due_date
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="PAYMENT STATUS"
                                                            value={
                                                                paymentStatus
                                                                    ? paymentStatus
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                        <Block
                                                            title="INSTALLMENTS"
                                                            value={
                                                                Array.isArray(
                                                                    payment?.payment,
                                                                ) &&
                                                                payment?.payment
                                                                    ?.length > 0
                                                                    ? payment
                                                                          ?.payment
                                                                          ?.length
                                                                    : '---'
                                                            }
                                                            className="col-span-2"
                                                            titleClassName="bg-yellow-100/50"
                                                            titleWrap={false}
                                                        />
                                                    </div>

                                                    {/* section heading */}
                                                    <div className="w-full border border-black flex justify-center py-2 bg-blue-200/20">
                                                        <Heading
                                                            text={`FEE TYPES`}
                                                        />
                                                    </div>

                                                    {/* Fee type heading */}
                                                    <div className="w-full grid grid-cols-12">
                                                        <Title className="text-black bg-yellow-100/50 col-span-2 ">
                                                            <p className="my-[5px]">
                                                                S/N{' '}
                                                            </p>
                                                        </Title>
                                                        <Title className="text-black bg-yellow-100/50 col-span-8">
                                                            <p className="my-[5px]">
                                                                FEE TYPE{' '}
                                                            </p>
                                                        </Title>
                                                        <Title className="text-black bg-yellow-100/50 col-span-2">
                                                            <p className="my-[5px]">
                                                                AMOUNT{' '}
                                                            </p>
                                                        </Title>
                                                    </div>

                                                    {invoice?.fee?.map(
                                                        (inv, i) => {
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="w-full grid grid-cols-12"
                                                                >
                                                                    <Title className="text-black  col-span-2 ">
                                                                        <p className="my-[5px]">
                                                                            {i +
                                                                                1}
                                                                        </p>
                                                                    </Title>
                                                                    <Title className="text-black  col-span-8">
                                                                        <p className="my-[5px]">
                                                                            {
                                                                                inv.feetype
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                    <Title className="text-black  col-span-2">
                                                                        <p className="my-[5px]">
                                                                            ₦
                                                                            {formatNumberWithCommas(
                                                                                Number(
                                                                                    inv?.discount_amount,
                                                                                ),
                                                                            )}
                                                                        </p>
                                                                    </Title>
                                                                </div>
                                                            )
                                                        },
                                                    )}

                                                    {/* section heading */}
                                                    <div className="w-full border border-black flex justify-center py-2 bg-blue-200/20">
                                                        <Heading
                                                            text={`TOTAL AMOUNT`}
                                                        />
                                                    </div>
                                                    {/* total amount */}
                                                    <div className="w-full grid grid-cols-12 ">
                                                        <Title className="text-black  col-span-2 ">
                                                            <p className="my-[5px]"></p>
                                                        </Title>
                                                        <Title className="text-black  col-span-8">
                                                            <p className="my-[5px]"></p>
                                                        </Title>
                                                        <Title className="text-black  col-span-2">
                                                            <p className="my-[5px] text-[18px] font-bold">
                                                                ₦
                                                                {formatNumberWithCommas(
                                                                    Number(
                                                                        totalAmount,
                                                                    ),
                                                                )}
                                                            </p>
                                                        </Title>
                                                    </div>

                                                    {/* section heading */}
                                                    {payment?.amount_paid && (
                                                        <div className="w-full border border-black flex justify-center py-2 bg-blue-200/20">
                                                            <Heading
                                                                text={`PAYMENT(S) MADE`}
                                                            />
                                                        </div>
                                                    )}

                                                    {/* payment made heading */}
                                                    {payment?.amount_paid && (
                                                        <div className="w-full grid grid-cols-12">
                                                            <Title className="text-black bg-yellow-100/50 col-span-2 ">
                                                                <p className="my-[5px]">
                                                                    DATE
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black bg-yellow-100/50 col-span-4">
                                                                <p className="my-[5px]">
                                                                    INSTALLMENT
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black bg-yellow-100/50 col-span-4">
                                                                <p className="my-[5px]">
                                                                    METHOD
                                                                </p>
                                                            </Title>
                                                            <Title className="text-black bg-yellow-100/50 col-span-2">
                                                                <p className="my-[5px]">
                                                                    AMOUNT{' '}
                                                                </p>
                                                            </Title>
                                                        </div>
                                                    )}

                                                    {payment?.payment?.map(
                                                        (pay, i) => {
                                                            return (
                                                                <div
                                                                    key={i}
                                                                    className="w-full grid grid-cols-12"
                                                                >
                                                                    <Title className="text-black  col-span-2 ">
                                                                        <p className="my-[5px]">
                                                                            {dayjs(
                                                                                pay?.paid_at,
                                                                            ).format(
                                                                                'Do MMM. YYYY',
                                                                            )}
                                                                        </p>
                                                                    </Title>
                                                                    <Title className="text-black  col-span-4">
                                                                        <p className="my-[5px]">
                                                                            Installment{' '}
                                                                            {i +
                                                                                1}
                                                                        </p>
                                                                    </Title>
                                                                    <Title className="text-black  col-span-4">
                                                                        <p className="my-[5px]">
                                                                            {
                                                                                pay?.payment_method
                                                                            }
                                                                        </p>
                                                                    </Title>
                                                                    <Title className="text-black  col-span-2">
                                                                        <p className="my-[5px]">
                                                                            ₦
                                                                            {formatNumberWithCommas(
                                                                                Number(
                                                                                    pay?.amount_paid,
                                                                                ),
                                                                            )}
                                                                        </p>
                                                                    </Title>
                                                                </div>
                                                            )
                                                        },
                                                    )}

                                                    {/* section heading */}
                                                    {Number(
                                                        payment?.amount_due,
                                                    ) > 0 && (
                                                        <div className="w-full border border-black flex justify-center py-2 bg-blue-200/20">
                                                            <Heading
                                                                text={`OUTSTANDING PAYMENT`}
                                                            />
                                                        </div>
                                                    )}
                                                    {/* outstanding amount */}
                                                    {Number(outstandingAmount) >
                                                        0 && (
                                                        <div className="w-full grid grid-cols-12">
                                                            <Title className="text-black  col-span-2 ">
                                                                <p className="my-[5px]"></p>
                                                            </Title>
                                                            <Title className="text-black  col-span-8">
                                                                <p className="my-[5px]"></p>
                                                            </Title>
                                                            <Title className="text-black  col-span-2">
                                                                <p className="my-[5px] text-[18px] font-bold">
                                                                    ₦
                                                                    {formatNumberWithCommas(
                                                                        Number(
                                                                            outstandingAmount,
                                                                        ),
                                                                    )}
                                                                </p>
                                                            </Title>
                                                        </div>
                                                    )}
                                                    {/* Bank Details */}
                                                    <div className="pt-[30px] pb-[50px] px-[20px] border-t-[1px] border-black">
                                                        <div className="w-full mb-[10px]">
                                                            <p className="font-bold uppercase text-black text-[18px]">
                                                                Payment Bank
                                                                Details
                                                            </p>
                                                        </div>
                                                        <div className="w-full grid grid-cols-12">
                                                            {allBanks?.oldBanks?.map(
                                                                (bk, i) => {
                                                                    return (
                                                                        <div
                                                                            key={
                                                                                i
                                                                            }
                                                                            className="col-span-3"
                                                                        >
                                                                            <p className="font-bold uppercase text-black text-[16px]">
                                                                                {
                                                                                    bk?.account_purpose
                                                                                }
                                                                            </p>
                                                                            <p className="uppercase text-black text-[16px]">
                                                                                {
                                                                                    bk?.bank_name
                                                                                }
                                                                            </p>
                                                                            <p className="uppercase text-black text-[16px]">
                                                                                {
                                                                                    bk?.account_name
                                                                                }
                                                                            </p>
                                                                            <p className="uppercase text-black text-[16px]">
                                                                                {
                                                                                    bk?.account_number
                                                                                }
                                                                            </p>
                                                                        </div>
                                                                    )
                                                                },
                                                            )}
                                                            {/* <div className="col-span-4 ">
                                                                <p className="font-bold uppercase text-black text-[16px]">
                                                                    Payment Bank
                                                                    Details
                                                                </p>
                                                                <p className=""></p>
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            {allLoading && (
                                <div className="flex items-center justify-center min-h-[50vh]">
                                    <Spinner size={40} />
                                </div>
                            )}
                        </div>
                    </div>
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
        // </div>
    )
}

export default ViewInvoice
