import { useMemo } from 'react'
import isEmpty from 'lodash/isEmpty'

function useAuthority2(
    userAuthority: string[] = [],
    authority: string[] = [],
    emptyCheck = false,
) {
    const roleMatched = useMemo(() => {
        return authority.some((role) => userAuthority.includes(role))
    }, [authority, userAuthority])

    if (
        isEmpty(authority) ||
        isEmpty(userAuthority) ||
        typeof authority === 'undefined'
    ) {
        return !emptyCheck
    }

    // console.log({userAuthority, authority})

    return roleMatched
}

export default useAuthority2
