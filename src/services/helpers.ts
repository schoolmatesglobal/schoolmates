import { TOKEN_NAME_IN_STORAGE } from '@/constants/api.constant'
import Cookies from 'js-cookie'

class Helpers {
    storeToken(token: any) {
        // Set a long expiration period (e.g., 1 year)
        Cookies.set(TOKEN_NAME_IN_STORAGE, token, { expires: 365 })
    }

    getToken() {
        return Cookies.get(TOKEN_NAME_IN_STORAGE) || null
    }

    eraseToken() {
        Cookies.remove(TOKEN_NAME_IN_STORAGE)
    }

    formatData(data: any) {
        return data?.data?.map((x) => ({
            ...x?.attributes,
            queryId: x?.id,
        }))
    }

    formatSingleData(data: any) {
        return { ...data?.data?.attributes, queryId: data?.data?.id }
    }
}

export default Helpers
