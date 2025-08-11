import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { AdaptiveCard } from '@/components/shared'
import { Button, Input } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import classNames from 'classnames'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { DirectorDetailsSchema, directorDetailsValidationSchema } from './util/schemas'
import { useDirectorDetails } from './util/useDirectorDetails'

const DirectorDetailsPage = () => {
    const {
        getDirectorDetails: { data, refetch, isFetching },
        postDirectorDetails: { mutate, isPending },
    } = useDirectorDetails()

    const allLoading = isFetching || isPending
    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<DirectorDetailsSchema>({
        defaultValues: {
            title: '',
            full_name: '',
        },
        resolver: zodResolver(directorDetailsValidationSchema),
    })

    const handleUpdate = (values: DirectorDetailsSchema) => {
        const { title, full_name } = values

        const payload = {
            dos: `${title} ${full_name}`,
        }

        mutate(payload, {
            onSuccess: () => {
                refetch()
                toastUtil(
                    'Update Successful',
                    'Director of studies updated successfully',
                    'success',
                )
            },
            onError: (err) => {
                console.log(err)
                toastUtil('Error', 'Director of studies update failed', 'danger')
            },
        })
    }

    const renderInputField = (
        name: keyof DirectorDetailsSchema,
        label: string,
        placeholder: string,
        transform?: (val: string) => string,
        pattern?: RegExp,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p className="whitespace-nowrap">{label}</p>
                    <InputWithSkeleton loading={allLoading}>
                        <Input
                            type="text"
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                let value = e.target.value
                                if (transform) value = transform(value)
                                if (pattern && !pattern.test(value)) return
                                field.onChange(value)
                            }}
                        />
                        {errors[name]?.message && (
                            <p className="text-[13px] text-red-600 mt-[10px] whitespace-nowrap">
                                {errors[name]?.message}
                            </p>
                        )}
                    </InputWithSkeleton>
                </div>
            )}
        />
    )

    useEffect(() => {
        if (data && data.dos) {
            const parts = data.dos.split(' ')
            const title = parts[0] || ''
            const full_name = parts.slice(1).join(' ') || ''
            setValue('title', title)
            setValue('full_name', full_name)
        }
    }, [data])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <AdaptiveCard>
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
                        <div className="md:col-span-1">
                            {renderInputField(
                                'title',
                                'Title',
                                'Enter Title',
                            )}
                        </div>
                        <div className="md:col-span-5">
                            {renderInputField(
                                'full_name',
                                'Full Name',
                                'Enter Full Name',
                            )}
                        </div>
                    </div>
                    <div className="w-full mt-[30px] flex justify-end">
                        <Button
                            variant="solid"
                            loading={isPending}
                            disabled={allLoading}
                            className="w-full md:w-auto min-w-[200px]"
                        >
                            Update DOS
                        </Button>
                    </div>
                </AdaptiveCard>
            </div>
        </form>
    )
}

export default DirectorDetailsPage