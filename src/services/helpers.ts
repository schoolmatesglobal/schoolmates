import { TOKEN_NAME_IN_STORAGE } from '@/constants/api.constant'
import Cookies from 'js-cookie'

class Helpers {
    // eslint-disable-next-line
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

    // eslint-disable-next-line
    formatData(data: any) {
        return data?.data?.map((x) => ({
            ...x?.attributes,
            queryId: x?.id,
        }))
    }

    // eslint-disable-next-line
    formatSingleData(data: any) {
        return { ...data?.data?.attributes, queryId: data?.data?.id }
    }

    convertBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader()
            fileReader.readAsDataURL(file)

            fileReader.onload = () => {
                resolve(fileReader.result)
            }

            fileReader.onerror = (error) => {
                reject(error)
            }
        })
    }
}

export default Helpers
