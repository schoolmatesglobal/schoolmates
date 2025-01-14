import type {
    AuthResult,
    OauthSignInCallbackPayload,
    SignUpCredential,
    Token,
    User,
} from '@/@types/auth'
import { useApiAuth } from '@/ApiHooks/useApiAuth'
import { userRole } from '@/config'
import appConfig from '@/configs/app.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import APIServices from '@/services/api-services'
import { apiSignUp } from '@/services/AuthService'
import { useSessionUser, useToken } from '@/store/authStore'
import { SignInFormSchema } from '@/views/auth/SignIn/components/SignInForm'
import type { ReactNode, Ref } from 'react'
import { useEffect, useImperativeHandle, useRef } from 'react'
import type { NavigateFunction } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import AuthContext from './AuthContext'
import { useHome } from '@/ApiHooks/useHome'
// import { useLogin } from '@/ApiHooks/auth/useLogin'
// import { useMutation } from '@tanstack/react-query'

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

    const {
        getSchoolQuery: { data, isSuccess },
        setGetSQStatus,
    } = useHome(authenticated)

    const navigatorRef = useRef<IsolatedNavigatorRef>(null)

    // const {
    //     // designationData,
    //     // designationLoading,
    //     // designationError,
    //     loginMutate,
    //     loginData,
    // } = useApiAuth()

    const redirect = () => {
        const search = window.location.search
        const params = new URLSearchParams(search)
        const redirectUrl = params.get(REDIRECT_URL_KEY)

        navigatorRef.current?.navigate(
            redirectUrl ? redirectUrl : appConfig.authenticatedEntryPath,
        )
    }

    const handleSignIn = (tokens: Token, userInput?: User) => {
        setToken(tokens.accessToken)
        setSessionSignedIn(true)

        if (userInput) {
            setUser({
                ...user,
                ...userInput,
                authority: [userRole(userInput.designation_id)],
            })
        }
        if (isSuccess && data) {
            setUser({
                ...user,
                school: {
                    ...data,
                },
            })
            setGetSQStatus(false)
        }
    }

    const handleSignOut = () => {
        setToken('')
        setUser({})
        setSessionSignedIn(false)
    }

    // const signIn = async (values: SignInCredential): AuthResult => {
    const signIn = async (values: SignInFormSchema): Promise<any> => {
        try {
            // const { mutate: loginMutate } = useLogin(values)

            // const resp = await apiSignIn(values)
            const resp = await apiServices.login(values)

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
                handleSignIn(
                    { accessToken: resp?.data?.token },
                    resp?.data?.user,
                )

                // setGetSQStatus(false)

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
        }
    }
    const oAuthSignIn = (
        callback: (payload: OauthSignInCallbackPayload) => void,
    ) => {
        callback({
            onSignIn: handleSignIn,
            redirect,
        })
    }

    // useEffect(() => {
    //     if (isSuccess && data) {
    //         setUser({
    //             ...user,
    //             school: {
    //                 ...data,
    //             },
    //         })
    //     }
    // }, [isSuccess, data])
    // useEffect(() => {
    //     isSuccess && data && setGetSQStatus(false)
    // }, [])

    return (
        <AuthContext.Provider
            value={{
                authenticated,
                user,
                signIn,
                signUp,
                signOut,
                oAuthSignIn,
            }}
        >
            {children}
            <IsolatedNavigator ref={navigatorRef} />
        </AuthContext.Provider>
    )
}

export default AuthProvider
