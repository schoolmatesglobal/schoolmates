import { toast } from '@/components/ui'
import APIServices from '@/services/api-services'
import { useMutation } from '@tanstack/react-query'

export const useApiAuth = () => {
    const apiServices = new APIServices()

    const loginMutation = useMutation({
        mutationFn: apiServices.login,
        onSuccess: (data) => {
            console.log({ data })
        },
    })

    

    return {
        loginMutation,
    }
}
