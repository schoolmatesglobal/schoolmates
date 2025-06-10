import { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'
import useAuthority from '@/utils/hooks/useAuthority'
import useAuthority2 from '@/utils/hooks/useAuthority2'
import useAuthority3 from '@/utils/hooks/useAuthority3'

type AuthorityGuardProps = PropsWithChildren<{
    userAuthority?: string[]
    userAuthority2?: string[]
    userAuthority3?: string[]
    authority?: string[]
    authority2?: string[]
    authority3?: string[]
}>

const AuthorityGuard = (props: AuthorityGuardProps) => {
    const {
        userAuthority = [],
        userAuthority2 = [],
        userAuthority3 = [],
        authority = [],
        authority2 = [],
        authority3 = [],
        children,
    } = props

    const roleMatched = useAuthority(userAuthority, authority)
    const roleMatched2 = useAuthority2(userAuthority2, authority2)
    const roleMatched3 = useAuthority3(userAuthority3, authority3)

    // console.log({
    //     userAuthority,
    //     authority,
    //     userAuthority2,
    //     authority2,
    //     userAuthority3,
    //     authority3,
    //     roleMatched,
    //     roleMatched2,
    //     roleMatched3,
    // })

    return (
        <>
            {roleMatched && roleMatched2 && roleMatched3 ? (
                children
            ) : (
                <Navigate to="/home" />
            )}
        </>
    )
    // return <>{roleMatched ? children : <Navigate to="/access-denied" />}</>
}

export default AuthorityGuard
