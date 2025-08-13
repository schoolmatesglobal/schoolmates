import ActionLink from '@/components/shared/ActionLink'
import Logo from '@/components/template/Logo'
import { useThemeStore } from '@/store/themeStore'
import useTimeOutMessage from '@/utils/hooks/useTimeOutMessage'
import SignInForm from './components/SignInForm'

type SignInProps = {
    signUpUrl?: string
    forgetPasswordUrl?: string
    disableSubmit?: boolean
}

export const SignInBase = ({
    signUpUrl = 'https://schmates.vercel.app/pricing#price',
    // forgetPasswordUrl = '/forgot-password',
    disableSubmit,
}: SignInProps) => {
    const [message, setMessage] = useTimeOutMessage()

    const mode = useThemeStore((state) => state.mode)

    console.log({
        message
    })

    return (
        <div className='h-full'>
            <div className="mb-8 text-center w-full flex justify-center">
                <Logo
                    type="full"
                    mode={mode}
                    imgClass="mx-auto"
                    logoWidth={180}
                />
            </div>
            <div className="mb-8 text-center">
                <h2 className="mb-3 text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome back!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                    Please enter your credentials to sign in
                </p>
            </div>
            {/* {message && (
                <Alert showIcon className="mb-4" type="danger">
                    <span className="break-all">{message}</span>
                </Alert>
            )} */}
            <SignInForm
                disableSubmit={disableSubmit}
                setMessage={setMessage}
                // passwordHint={
                //     <div className="mb-7 mt-2">
                //         <ActionLink
                //             to={forgetPasswordUrl}
                //             className="font-semibold heading-text mt-2 underline"
                //             themeColor={false}
                //         >
                //             Forgot password
                //         </ActionLink>
                //     </div>
                // }
            />
            {/* <div className="mt-8">
                <div className="flex items-center gap-2 mb-6">
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]" />
                    <p className="font-semibold heading-text">
                        or countinue with
                    </p>
                    <div className="border-t border-gray-200 dark:border-gray-800 flex-1 mt-[1px]" />
                </div>
                <OauthSignIn
                    disableSubmit={disableSubmit}
                    setMessage={setMessage}
                />
            </div> */}
            <div className="mt-8">
                <div className="text-center">
                    <span className="text-gray-600 dark:text-gray-400 text-sm">
                        {`Don't have an account yet?`}{' '}
                    </span>
                    <ActionLink
                        href={signUpUrl}
                        target="_blank"
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold text-sm transition-colors"
                        themeColor={false}
                    >
                        Sign up
                    </ActionLink>
                </div>
            </div>
        </div>
    )
}

const SignIn = () => {
    return <SignInBase />
}

export default SignIn
