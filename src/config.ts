import { ToastProps } from './components/ui'

const url1 = 'https://staging.sapsms.com/api'
const url2 = 'https://dashboard.sapsms.com/api'
// const url2 = 'https://staging.sapsms.com/api'
// const url2 = "https://goshenpillarsportal.schoolmateglobal.com/esc/api";

export const backendAPI = (function () {
    if (window.location.href.includes('https://staging.schoolmateglobal.com')) {
        return url1 // Update with your development API URL
    } else if (
        window.location.href.includes('https://portal.schoolmateglobal.com')
    ) {
        return url2
    } else if (
        window.location.href.includes('https://schoolmates.vercel.app/')
    ) {
        return url1
    } else {
        return url1
    }
})()

export const isProductionCheck = (function () {
    if (window.location.href.includes('https://staging.schoolmateglobal.com')) {
        return true // Update with your development API URL
    } else if (
        window.location.href.includes('https://portal.schoolmateglobal.com')
    ) {
        return true
    } else if (
        window.location.href.includes('https://schoolmates.vercel.app/')
    ) {
        return true
    } else {
        return false
    }
})()

export const queryOptions = {
    retry: 2,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    staleTime: 24 * 60 * 60 * 1000,
}

export const userRole = (id: string | undefined, sentenceCase?: boolean) => {
    if (id === '1') {
        return sentenceCase ? 'Admin' : 'admin'
    } else if (id === '2') {
        return sentenceCase ? 'Account' : 'account'
    } else if (id === '3') {
        return sentenceCase ? 'Principal' : 'principal'
    } else if (id === '4') {
        return sentenceCase ? 'Teacher' : 'teacher'
    } else if (id === '6') {
        return sentenceCase ? 'Superadmin' : 'superadmin'
    } else if (id === '7') {
        return sentenceCase ? 'Student' : 'student'
    }
}

export const notificationOptions: ToastProps = {
    placement: 'top-center',
    transitionType: 'fade',
}
