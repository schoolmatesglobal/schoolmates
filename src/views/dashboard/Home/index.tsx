import { useDesignation } from '@/utils/useDesignation'
import PrincipalHome from './components/principal'
import AccountHome from './components/account'
import AdminHome from './components/admin'
import TeacherHome from './components/teacher'
import StudentHome from './components/student'
import SuperAdminHome from './components/superAdmin'

const HomePage = () => {
    const { user, } = useDesignation()



    console.log({
        user
    })

    return (
        <div className="flex flex-col gap-4">
            {user?.designation_id === '3' && <PrincipalHome />}
            {user?.designation_id === '2' && <AccountHome />}
            {user?.designation_id === '1' && <AdminHome />}
            {user?.designation_id === '4' && <TeacherHome />}
            {user?.designation_id === '7' && <StudentHome />}
            {user?.designation_id === '6' && <SuperAdminHome />}
        </div>
    )
}

export default HomePage
