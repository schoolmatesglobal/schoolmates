import Cookies from 'js-cookie'

class Helpers {
    storeToken(token: any) {
        // Set a long expiration period (e.g., 1 year)
        Cookies.set('userToken', token, { expires: 365 })
    }

    getToken() {
        return Cookies.get('userToken') || null
    }

    eraseToken() {
        Cookies.remove('userToken')
    }

    formatData(data: any) {
        return data?.data?.map((x) => ({
            ...x?.attributes,
            id: x?.id,
        }))
    }

    formatSingleData(data: any) {
        return { ...data?.data?.attributes, id: data?.data?.id }
    }
}

export default Helpers
