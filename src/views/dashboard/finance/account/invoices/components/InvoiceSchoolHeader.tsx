import { User } from '@/@types/auth'
import classNames from '@/utils/classNames'
import { useEffect, useState } from 'react'

const InvoiceSchoolHeader = ({
    user,
    paymentStatus,
}: {
    user: User
    paymentStatus?: string
    // selectedStudent: GetStudentByClassD | User | null
    // placeholder: string
}) => {
    const [logoSrc, setLogoSrc] = useState(
        user?.school?.schlogo || '/img/avatars/schoolPlaceholder.png',
    )

    useEffect(() => {
        function getCORSLogoUrl(url: string) {
            if (!url) return '/img/avatars/schoolPlaceholder.png'
            if (
                url.includes('admin.sapsms.com') ||
                url.includes('goshenpillarsportal.schoolmateglobal.com')
            ) {
                // Use a CORS proxy for this domain
                return `https://corsproxy.io/?${url}`
            }
            return url
        }
        async function fetchLogo() {
            if (!user?.school?.schlogo) {
                setLogoSrc('/img/avatars/schoolPlaceholder.png')
                return
            }
            try {
                const logoUrl = getCORSLogoUrl(user.school.schlogo)
                // Try to fetch as blob and convert to data URL for CORS safety
                const response = await fetch(logoUrl, {
                    mode: 'cors',
                })
                const blob = await response.blob()
                const reader = new window.FileReader()
                reader.onloadend = () => setLogoSrc(reader.result as string)
                reader.readAsDataURL(blob)
            } catch {
                setLogoSrc('/img/avatars/schoolPlaceholder.png')
            }
        }
        fetchLogo()
    }, [user?.school?.schlogo])
    // const subjectsLoading = useAtomValue(subjectsLoadingAtom2)

    // const { isStudent } = useDesignation()

    // console.log({
    //     logoSrc,
    //     user,
    // })

    return (
        <div
            className={classNames(
                'w-full border border-black flex items-center justify-center  py-5 px-5 bg-blue-200/20',
                {
                    'justify-between': paymentStatus === 'Fully Paid',
                },
            )}
        >
            <div className="flex space-x-[10px]">
                <img
                    src={logoSrc}
                    alt="school_logo"
                    className="h-[100px] w-fit object-contain mix-blend-multiply"
                    style={{ background: '#fff' }}
                    crossOrigin="anonymous"
                    onError={() =>
                        setLogoSrc('/img/avatars/schoolPlaceholder.png')
                    }
                />
                <div className="flex flex-col  items-start justify-center">
                    <h4 className="text-black uppercase">
                        {user?.school?.schname}
                    </h4>
                    <div className="flex text-[13px] flex-col items-start gap-y-[0px] mt-[0px]">
                        {user?.school?.schaddr && (
                            <p className="text-black text-center max-w-[500px]">
                                <span className="font-bold">Address: </span>{' '}
                                {user?.school?.schaddr}
                            </p>
                        )}
                        {user?.school?.schphone && (
                            <p className="text-black">
                                <span className="font-bold">Tel: </span>{' '}
                                {user?.school?.schphone}
                            </p>
                        )}
                        {user?.school?.schemail && (
                            <p className="text-black">
                                <span className="font-bold">Email: </span>{' '}
                                {user?.school?.schemail}
                            </p>
                        )}
                        {user?.school?.schwebsite && (
                            <p className="text-black">
                                <span className="font-bold">Website: </span>{' '}
                                {user?.school?.schwebsite}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {paymentStatus === 'Fully Paid' && (
                <div className=" flex items-center ">
                    <img
                        src={`/img/others/stamp.png`}
                        alt="school_logo"
                        className="h-[100px] w-fit object-contain mix-blend-multiply rotate-[-20deg]"
                        style={{ background: '#fff' }}
                        crossOrigin="anonymous"
                        onError={() =>
                            setLogoSrc('/img/avatars/schoolPlaceholder.png')
                        }
                    />
                </div>
            )}
            {/* <div className="col-span-2 col-end-10 flex justify-end">
                <div className="w-[120px] h-[120px] relative flex justify-center items-center">
                    <div
                        className={classNames(
                            'size-[130px] absolute animate-spin rounded-full  border-t-[20px] border-blue-400 opacity-0',
                            {
                                'opacity-1': isLoading,
                            },
                        )}
                    ></div>
                    <Avatar
                        size={120}
                        src={selectedStudent?.image || placeholder}
                    />
                </div>
            </div> */}
        </div>
    )
}

export default InvoiceSchoolHeader
