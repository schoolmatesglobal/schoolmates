import type {
    AuthResult,
    OauthSignInCallbackPayload,
    SignUpCredential,
    Token,
    User,
} from '@/@types/auth'
import { queryOptions, userRole } from '@/config'
import appConfig from '@/configs/app.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import APIServices from '@/services/api-services'
import { apiSignUp } from '@/services/AuthService'
import { useSessionUser, useToken } from '@/store/authStore'
import { SignInFormSchema } from '@/views/auth/SignIn/components/SignInForm'
import type { ReactNode, Ref } from 'react'
import { useImperativeHandle, useRef } from 'react'
import type { NavigateFunction } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import AuthContext from './AuthContext'
import { useQuery } from '@tanstack/react-query'
import { GetCurrentAcademicPeriodD } from '@/services/api-types'
import { useAutoSignOutOn401 } from '@/services/useAutoSignOutOn401'
// import { useHome } from '@/views/dashboard/Home/util/hook'

type AuthProviderProps = { children: ReactNode }

export type IsolatedNavigatorRef = {
    navigate: NavigateFunction
}

const IsolatedNavigator = ({ ref }: { ref: Ref<IsolatedNavigatorRef> }) => {
    const navigate = useNavigate()

    useImperativeHandle(ref, () => {
        return {
            navigate,
        }
    }, [navigate])

    return <></>
}

function AuthProvider({ children }: AuthProviderProps) {
    const apiServices = new APIServices()

    const signedIn = useSessionUser((state) => state.session.signedIn)
    const user = useSessionUser((state) => state.user)
    const setUser = useSessionUser((state) => state.setUser)
    const setSessionSignedIn = useSessionUser(
        (state) => state.setSessionSignedIn,
    )
    const { token, setToken } = useToken()

    const authenticated = Boolean(token && signedIn)

    const navigatorRef = useRef<IsolatedNavigatorRef>(null)

    // get current academic period ////
    // const getCurrentAcademicPeriod = useQuery({
    const { data: currentAcademicPeriod, error } = useQuery({
        ...queryOptions,
        queryKey: ['GET_CURRENT_ACADEMIC_PERIOD'],
        queryFn: apiServices.getCurrentAcademicPeriod,
        enabled: authenticated,
        select: (data) => {
            // console.log({ capData: data })
            const res = data?.data
            return res ?? ({} as GetCurrentAcademicPeriodD)
        },
    })

    useAutoSignOutOn401([error])

    const handleSignIn = (tokens: Token, userInput?: User) => {
        setToken(tokens.accessToken)
        setSessionSignedIn(true)

        if (userInput) {
            const authority = userRole(userInput?.designation_id) as string
            const isPreschool =
                userInput.is_preschool === 'true' ||
                userInput.is_preschool === true
                    ? true
                    : false
            setUser({
                ...user,
                ...userInput,
                userName: userInput.username,
                is_preschool: isPreschool,
                authority: [authority],
                authority2: [isPreschool ? 'preschool' : 'elementary'],
                authority3: [
                    userInput?.plan ? userInput?.plan : 'STARTER PLAN',
                ],
            })
        }
    }

    const handleSignOut = () => {
        setToken('')
        setUser({})
        setSessionSignedIn(false)
    }

    // const signIn = async (values: SignInCredential): AuthResult => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const signIn = async (values: SignInFormSchema): Promise<any> => {
        try {
            // const { mutate: loginMutate } = useLogin(values)

            // const resp = await apiSignIn(values)
            const resp = await apiServices.login(values)

            const user: User = resp?.data?.user

            // loginMutate(values) ?? {}

            // const resp2 = loginData

            console.log({
                values,
                resp,
                // loginData,
                auth: userRole(resp?.data?.user?.designation_id),
                // designationData,
            })

            if (resp) {
                handleSignIn({ accessToken: resp?.data?.token }, user)

                redirect()
                return {
                    status: 'success',
                    message: 'Welcome onboard',
                }
            }
            return {
                status: 'failed',
                message: 'Unable to sign in',
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const signUp = async (values: SignUpCredential): AuthResult => {
        try {
            const resp = await apiSignUp(values)
            if (resp) {
                handleSignIn({ accessToken: resp.token }, resp.user)
                redirect()
                return {
                    status: 'success',
                    message: '',
                }
            }
            return {
                status: 'failed',
                message: 'Unable to sign up',
            }
            // eslint-disable-next-line  @typescript-eslint/no-explicit-any
        } catch (errors: any) {
            return {
                status: 'failed',
                message: errors?.response?.data?.message || errors.toString(),
            }
        }
    }

    const signOut = async () => {
        try {
            // await apiSignOut()
            handleSignOut()
        } finally {
            navigatorRef.current?.navigate(appConfig.unAuthenticatedEntryPath)
            // Perform a "silent" reload by re-navigating to the same path
            setTimeout(() => {
                window.location.href = window.location.pathname // Refreshes without full reload UX
            }, 0)
        }
    }
    const signOut2 = async (redirectUrl?: string) => {
        const path = redirectUrl || window.location.pathname
        setToken('')
        setUser({})
        setSessionSignedIn(false)
        // Persist redirectUrl in localStorage for post-reload retrieval
        localStorage.setItem(REDIRECT_URL_KEY, path)
        navigatorRef.current?.navigate(
            `${appConfig.unAuthenticatedEntryPath}?redirectUrl=${encodeURIComponent(path)}`,
        )
        setTimeout(() => {
            window.location.href = window.location.pathname // Refreshes without full reload UX
        }, 0)
    }
    const oAuthSignIn = (
        callback: (payload: OauthSignInCallbackPayload) => void,
    ) => {
        callback({
            onSignIn: handleSignIn,
            redirect,
        })
    }

    // Patch redirect to use persisted redirectUrl if present
    const redirect = () => {
        const search = window.location.search
        const params = new URLSearchParams(search)
        let redirectUrl: string | null = params.get(REDIRECT_URL_KEY)
        // If not in query, check localStorage (for 401/429 signOut2)
        if (!redirectUrl) {
            redirectUrl = localStorage.getItem(REDIRECT_URL_KEY)
        }
        // Clear after use
        if (redirectUrl) {
            localStorage.removeItem(REDIRECT_URL_KEY)
        }
        navigatorRef.current?.navigate(
            redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath,
        )
    }

    return (
        <AuthContext.Provider
            value={{
                authenticated,
                user,
                signIn,
                signUp,
                signOut,
                signOut2,
                oAuthSignIn,
                currentAcademicPeriod,
            }}
        >
            {children}
            <IsolatedNavigator ref={navigatorRef} />
        </AuthContext.Provider>
    )
}

export default AuthProvider
