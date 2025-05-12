import { useEffect } from 'react'
import { AxiosError } from 'axios'
import { useAuth } from '@/auth'

export function useAutoSignOutOn401(errors: Array<unknown>) {
  const { signOut2 } = useAuth()

  useEffect(() => {
    const has401 = errors.some((err) => {
      return (err as AxiosError)?.response?.status === 401
    })

    if (has401) {
    //   const redirectPath = window.location.pathname + window.location.search
    //   signOut2(redirectPath) // If `signOut2` accepts redirect
    signOut2()
    }
  }, [signOut2, ...errors])
}
