import { User } from '@/@types/auth'
import { useState, useEffect } from 'react'
// import { subjectsLoadingAtom2 } from '../util/store'

const SchoolHeader = ({ user }: { user: User; classN?: string }) => {
    // const subjectsLoading = useAtomValue(subjectsLoadingAtom2)
    // const subjectsLoading = true

    // const { isStudent } = useDesignation()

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

    return (
        <div className="w-full border border-black flex flex-col items-center py-5 px-5 bg-lime-200/20">
            <div className="flex items-center">
                <img
                    src={logoSrc}
                    alt="school_logo"
                    className="h-[70px] w-fit object-contain mix-blend-multiply "
                />
            </div>
            <div className="flex flex-col  items-center justify-center">
                <div className="flex text-[13px] flex-col items-center gap-y-[0px] mt-[0px]">
                    {user?.school?.schname && (
                        <p className=" text-[18px] text-green-700 font-bold text-center max-w-[500px]">
                            {user?.school?.schname}
                        </p>
                    )}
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
                {/* <h4 className="text-green-700 uppercase">
                    {classN ? `${classN?.toUpperCase()} -` : 'XXX-XXX -'} BROAD
                    SHEET
                </h4> */}
            </div>
        </div>
    )
}

export default SchoolHeader
