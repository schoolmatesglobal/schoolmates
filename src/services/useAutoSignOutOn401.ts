import { useEffect } from 'react'
import { AxiosError } from 'axios'
import { useAuth } from '@/auth'

export function useAutoSignOutOn401(errors: Array<unknown>) {
    const { signOut2 } = useAuth()

    useEffect(() => {
        const has401 = errors.some((err) => {
            return (err as AxiosError)?.response?.status === 401
        })
        const has429 = errors.some((err) => {
            return (err as AxiosError)?.response?.status === 429
        })

        if (has401) {
            localStorage.setItem(
                'AUTO_SIGNOUT_TOAST',
                JSON.stringify({
                    type: 'danger',
                    title: 'Server Revalidation',
                    message: 'Please log back in',
                }),
            )
            signOut2()
            // setTimeout(() => {
            //     toastUtil('Server Maintenance', 'Please log back in', 'danger')
            // }, 2000)
        } else if (has429) {
            localStorage.setItem(
                'AUTO_SIGNOUT_TOAST',
                JSON.stringify({
                    type: 'danger',
                    title: 'Server Congestion',
                    message: 'Please sign-in again in 2 minutes',
                }),
            )
            signOut2()
            // setTimeout(() => {
            //     toastUtil(
            //         'Server Maintenance',
            //         'Please log back in 5 minutes',
            //         'danger',
            //     )
            // }, 2000)
        }
    }, [signOut2, ...errors])
}
