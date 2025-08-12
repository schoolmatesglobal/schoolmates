import type { CommonProps } from '@/@types/common'
import { useAuth } from '@/auth'
import PasswordInput from '@/components/shared/PasswordInput'
import Button from '@/components/ui/Button'
import { Form, FormItem } from '@/components/ui/Form'
import Input from '@/components/ui/Input'
import classNames from '@/utils/classNames'
import { useEffect } from 'react'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'

interface SignInFormProps extends CommonProps {
    disableSubmit?: boolean
    passwordHint?: string | ReactNode
    setMessage?: (message: string) => void
}

// type SignInFormSchema = {
//     email: string
//     password: string
// }

const validationSchema = z.object({
    username: z
        .string({ required_error: 'Username is required' })
        .min(1, { message: 'Username is required' }),
    password: z
        .string({ required_error: 'Password is required' })
        .min(1, { message: 'Password is required' }),
})

export type SignInFormSchema = z.infer<typeof validationSchema>

const SignInForm = (props: SignInFormProps) => {
    const [isSubmitting, setSubmitting] = useState<boolean>(false)

    const { disableSubmit = false, className, setMessage, passwordHint } = props

    const {
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<SignInFormSchema>({
        defaultValues: {
            username: '',
            password: '',
            // username: 'admin-01@ecme.com',
            // password: '123Qwe',
        },
        resolver: zodResolver(validationSchema),
    })

    // const { key } = useApiAuth()

    const { signIn } = useAuth()

    useEffect(() => {
        const toastData = localStorage.getItem('AUTO_SIGNOUT_TOAST')
        if (toastData) {
            try {
                const { type, title, message } = JSON.parse(toastData)
                setTimeout(() => {
                    toastUtil(title, message, type)
                    localStorage.removeItem('AUTO_SIGNOUT_TOAST')
                }, 2000)
            } catch (error) {
                console.log(error)
            }
        }
    }, [])

    const onSignIn = async (values: SignInFormSchema) => {
        const { username, password } = values

        if (!disableSubmit) {
            setSubmitting(true)

            const result = await signIn({ username, password })

            if (result?.status === 'failed') {
                setMessage?.(result.message)
                toastUtil('Login Error', result.message, 'danger')
            }
        }

        setSubmitting(false)
    }

    // console.log({ key })

    return (
        <div className={className}>
            <Form onSubmit={handleSubmit(onSignIn)}>
                <FormItem
                    label="Username"
                    invalid={Boolean(errors.username)}
                    errorMessage={errors.username?.message}
                    className="mb-6"
                >
                    <Controller
                        name="username"
                        control={control}
                        render={({ field }) => (
                            <Input
                                type="username"
                                placeholder="Enter your username"
                                autoComplete="off"
                                className="h-12 text-base"
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                <FormItem
                    label="Password"
                    invalid={Boolean(errors.password)}
                    errorMessage={errors.password?.message}
                    className={classNames('mb-6', {
                        'mb-0': passwordHint,
                        'mb-8': errors.password?.message,
                    })}
                >
                    <Controller
                        name="password"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <PasswordInput
                                type="text"
                                placeholder="Enter your password"
                                autoComplete="off"
                                className="h-12 text-base"
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                {passwordHint}
                <Button
                    block
                    loading={isSubmitting}
                    variant="solid"
                    type="submit"
                    className="h-12 text-base font-semibold mt-8 "
                >
                    {isSubmitting ? 'Signing in...' : 'Sign In'}
                </Button>
            </Form>
        </div>
    )
}

export default SignInForm
