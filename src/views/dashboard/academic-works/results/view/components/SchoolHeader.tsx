import { User } from '@/@types/auth'
import { Avatar } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'
import { useState, useEffect } from 'react'

const SchoolHeader = ({
    user,
    selectedStudent,
    placeholder,
    isLoading,
}: {
    user: User
    selectedStudent: GetStudentByClassD | User | null
    placeholder: string
    isLoading: boolean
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
        <div className="w-full border border-black grid grid-cols-9 py-5 px-5 bg-lime-200/20">
            <div className="col-span-2 col-start-1 flex items-center">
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
            </div>
            <div className="flex flex-col col-span-5 items-center justify-center">
                <h4 className="text-green-700 uppercase">
                    {user?.school?.schname}
                </h4>
                <div className="flex text-[13px] flex-col items-center gap-y-[0px] mt-[0px]">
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
            <div className="col-span-2 col-end-10 flex justify-end">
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
            </div>
        </div>
    )
}

export default SchoolHeader
