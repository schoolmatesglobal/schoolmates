import { User } from '@/@types/auth'
import { Avatar } from '@/components/ui'
import { GetStudentByClassD } from '@/services/api-types'
import classNames from '@/utils/classNames'
// import { subjectsLoadingAtom2 } from '../util/store'

const SchoolHeader = ({ user, classN }: { user: User; classN?: string }) => {
    // const subjectsLoading = useAtomValue(subjectsLoadingAtom2)
    const subjectsLoading = true

    // const { isStudent } = useDesignation()

    return (
        <div className="w-full border border-black flex flex-col items-center py-5 px-5 bg-lime-200/20">
            <div className="flex items-center">
                <img
                    src={user?.school?.schlogo}
                    alt="school_logo"
                    className="h-[70px] w-fit object-contain mix-blend-multiply"
                />
            </div>
            <div className="flex flex-col  items-center justify-center">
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
                {/* <h4 className="text-green-700 uppercase">
                    {classN ? `${classN?.toUpperCase()} -` : 'XXX-XXX -'} BROAD
                    SHEET
                </h4> */}
            </div>
        </div>
    )
}

export default SchoolHeader
