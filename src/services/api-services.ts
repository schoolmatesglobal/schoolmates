import axios from 'axios'
import Helpers from './helpers'
import { backendAPI } from '@/config'
import { SignInFormSchema } from '@/views/auth/SignIn/components/SignInForm'
import {
    GetMidTermResultAPR,
    GetSchoolAPR,
    GetStudentByClassAPR,
    GetSubjectByClassAPR,
    getSubjectByClassAPR,
} from './api-types'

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

    async getStudentByClass(className: string): Promise<GetStudentByClassAPR> {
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

    async getSubjectByClass(className: string): Promise<GetSubjectByClassAPR> {
        const { data } = await axios.get(`${backendAPI}/subject/${className}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${super.getToken()}`,
            },
        })
        return data
    }

    async getMidTermResult(studentId: string, term: string, session: string): Promise<GetMidTermResultAPR> {
        const { data } = await axios.get(
          `${backendAPI}/midtermresult/${studentId}/${term}/${session}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${super.getToken()}`,
            },
          }
        );
    
        return data;
      }
}

export default APIServices
