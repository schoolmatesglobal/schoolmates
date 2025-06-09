import { useSessionUser } from '@/store/authStore'

export const useDesignation = () => {
    const user = useSessionUser((state) => state.user)

    const mergedClass = user?.class_assigned ? user?.class_assigned : user?.present_class
    const isAdminPrincipal =
        user?.authority?.some(
            (auth) =>
                auth === 'admin' ||
                auth === 'principal' ||
                auth === 'superadmin',
        ) ?? false
    const isStudent =
        user?.authority?.some((auth) => auth === 'student') ?? false

    const isPreSchool = user?.is_preschool

    console.log({ user })

    return {
        mergedClass,
        isAdminPrincipal,
        isStudent,
        user,
        isPreSchool,
    }
}
