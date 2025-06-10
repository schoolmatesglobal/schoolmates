import useAuthority from '@/utils/hooks/useAuthority'
import type { CommonProps } from '@/@types/common'
import useAuthority2 from '@/utils/hooks/useAuthority2'
import useAuthority3 from '@/utils/hooks/useAuthority3'

interface AuthorityCheckProps extends CommonProps {
    userAuthority: string[]
    authority: string[]
    userAuthority2: string[]
    authority2: string[]
    userAuthority3: string[]
    authority3: string[]
}

const AuthorityCheck = (props: AuthorityCheckProps) => {
    const {
        userAuthority = [],
        authority = [],
        userAuthority2 = [],
        authority2 = [],
        userAuthority3 = [],
        authority3 = [],
        children,
    } = props

    const roleMatched = useAuthority(userAuthority, authority)
    const roleMatched2 = useAuthority2(userAuthority2, authority2)
    const roleMatched3 = useAuthority3(userAuthority3, authority3)


    return <>{roleMatched && roleMatched2 && roleMatched3 ? children : null}</>
}

export default AuthorityCheck
