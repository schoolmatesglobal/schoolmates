export type SignInCredential = {
    username: string
    password: string
}

export type SignInResponse = {
    token: string
    user: {
        userId: string
        userName: string
        authority: string[]
        avatar: string
        email: string
    }
}

export type SignUpResponse = SignInResponse

export type SignUpCredential = {
    userName: string
    email: string
    password: string
}

export type ForgotPassword = {
    email: string
}

export type ResetPassword = {
    password: string
}

export type AuthRequestStatus = 'success' | 'failed' | ''

export type AuthResult = Promise<{
    status: AuthRequestStatus
    message: string
}>

export type SchoolType = {
    sch_id?: string
    schname?: string
    schaddr?: string
    schphone?: string
    schemail?: string
    schmotto?: string
    schwebsite?: string
    schlogo?: string
}

export type User = {
    userId?: string
    avatar?: string
    image?: string
    userName?: string
    email?: string
    dob?: string
    email_address?: string
    authority?: string[]
    authority2?: string[]
    authority3?: string[]
    accountUserName?: string
    address?: string
    id?: string | number
    sch_id?: string
    campus?: string
    gender?: string
    admission_number?: string
    designation_id?: string | undefined
    department?: string
    surname?: string
    firstname?: string
    middlename?: string
    username?: string
    phoneno?: string
    class?: string
    present_class?: string
    class_id?: string | number
    class_assigned?: string
    teacher_type?: string
    signature?: string
    status?: string
    school?: SchoolType
    plan?: string
    subjects?: object[]
    is_preschool?: string | boolean
}

export type Token = {
    accessToken: string
    refereshToken?: string
}

export type OauthSignInCallbackPayload = {
    onSignIn: (tokens: Token, user?: User) => void
    redirect: () => void
}
