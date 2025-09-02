import {
    ADMIN,
    PRINCIPAL,
    STUDENT,
    SUPERADMIN,
} from '@/constants/roles.constant'
import { useSessionUser } from '@/store/authStore'

export const useDesignation = () => {
    const user = useSessionUser((state) => state.user)

    // const { currentAcademicPeriod } = useAuth()

    // const {
    //     getCurrentAcademicPeriod: { data: academicPeriod },
    // } = useAcademicPeriod()

    // const mergedClass = user?.class_assigned
    //     ? user?.class_assigned
    //     : user?.present_class

    const isAdminPrincipal =
        user?.authority?.some(
            (auth) =>
                auth === ADMIN || auth === PRINCIPAL || auth === SUPERADMIN,
        ) ?? false
    const isStudent = user?.authority?.some((auth) => auth === STUDENT) ?? false

    const isPreSchool = user?.is_preschool

    const classN = user?.class_assigned
        ? user?.class_assigned
        : user?.present_class

    const classID = user?.class_id

    const mergedClass = isStudent ? user?.present_class : classN

    // console.log({ user })

    return {
        mergedClass,
        classID,
        isAdminPrincipal,
        isStudent,
        user,
        isPreSchool,
        // currentAcademicPeriod
    }
}
