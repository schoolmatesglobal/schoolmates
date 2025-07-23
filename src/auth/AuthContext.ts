import type {
    AuthResult,
    OauthSignInCallbackPayload,
    SignInCredential,
    SignUpCredential,
    User,
} from '@/@types/auth'
import { createContext } from 'react'

type Auth = {
    authenticated: boolean
    user: User
    signIn: (values: SignInCredential) => AuthResult
    signUp: (values: SignUpCredential) => AuthResult
    signOut: () => void
    signOut2: (value?: string) => void
    oAuthSignIn: (
        callback: (payload: OauthSignInCallbackPayload) => void,
    ) => void
    // currentAcademicPeriod?: GetCurrentAcademicPeriodD
}

const defaultFunctionPlaceHolder = async (): AuthResult => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    return {
        status: '',
        message: '',
    }
}

const defaultOAuthSignInPlaceHolder = (
    callback: (payload: OauthSignInCallbackPayload) => void,
): void => {
    callback({
        onSignIn: () => {},
        redirect: () => {},
    })
}

const AuthContext = createContext<Auth>({
    authenticated: false,
    user: {},
    signIn: async () => defaultFunctionPlaceHolder(),
    signUp: async () => defaultFunctionPlaceHolder(),
    signOut: () => {},
    signOut2: () => {},
    oAuthSignIn: defaultOAuthSignInPlaceHolder,
    // currentAcademicPeriod: {} as GetCurrentAcademicPeriodD,
})

export default AuthContext
