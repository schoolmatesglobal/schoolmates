import axios from 'axios'
import Helpers from './helpers'
import { backendAPI } from '@/config'
import { SignInFormSchema } from '@/views/auth/SignIn/components/SignInForm'
import {
    ComputeMidTermResultD as AddMidTermResultD,
    GetMidTermResultAPR,
    GetSchoolAPR,
    GetStudentByClassAPR,
    GetStudentByClassD,
    GetSubjectByClassAPR,
    getSubjectByClassAPR,
    ReleaseResultD,
} from './api-types'
import { User } from '@/@types/auth'
import {
    OptionState,
    OptionType,
} from '@/views/dashboard/results/results-compute/util/constant'

class APIServices extends Helpers {
    async login(body: SignInFormSchema) {
        const { data } = await axios.post(`${backendAPI}/login`, { ...body })

        // super.storeToken(data?.data?.token)

        return data
    }

    // async register(body) {
    //     const { data } = await axios.post(`${backendAPI}/register`, { ...body })

    //     // super.storeToken(data?.data?.token)

    //     return data
    // }

    async getDesignation() {
        const { data } = await axios.get(`${backendAPI}/designation`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getSchool(): Promise<GetSchoolAPR> {
        const { data } = await axios.get(`${backendAPI}/school`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async getStudentByClass(
        className: User['class'],
    ): Promise<GetStudentByClassAPR> {
        const { data } = await axios.get(
            `${backendAPI}/studentbyclass/${className}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async getSubjectByClass(
        className: User['class'],
    ): Promise<GetSubjectByClassAPR> {
        const { data } = await axios.get(`${backendAPI}/subject/${className}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async getMidTermResult(
        studentId: GetStudentByClassD['id'],
        term: OptionType['value'],
        session: OptionType['value'],
    ): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
            `${backendAPI}/midtermresult/${studentId}/${term}/${session}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )

        return data
    }

    async addMidTermResult(body: AddMidTermResultD) {
        const { data } = await axios.post(`${backendAPI}/midTermResult`, body, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })

        return data
    }

    async releaseResult(body: ReleaseResultD) {
        const { data } = await axios.patch(
            `${backendAPI}/release/result`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }

    async withholdResult(body: ReleaseResultD) {
        const { data } = await axios.patch(
            `${backendAPI}/withhold/result`,
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${super.getToken()}`,
                },
            },
        )
        return data
    }
}

export default APIServices
