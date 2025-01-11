import axios from 'axios'
import Helpers from './helpers'
import { backendAPI } from '@/config'

class APIServices extends Helpers {
    async login(body: any) {
        const { data } = await axios.post(`${backendAPI}/login`, { ...body })

        // super.storeToken(data?.data?.token)

        return data
    }

    async register(body: any) {
        const { data } = await axios.post(`${backendAPI}/register`, { ...body })

        // super.storeToken(data?.data?.token)

        return data
    }
}

export default APIServices
