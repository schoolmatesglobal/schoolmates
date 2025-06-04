import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Button, Card, Input } from '@/components/ui'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import classNames from 'classnames'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { ResumptionSchema, resumptionValidationSchema } from './util/schemas'
import { useResumption } from './util/useResumption'

const ResumptionPage = () => {
    const {
        getResumption: { data, refetch, isFetching },
        postResumption: { mutate, isPending },
    } = useResumption()

    const allLoading = isFetching || isPending
    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<ResumptionSchema>({
        defaultValues: {
            closing_date: '',
            resumption_date: '',
        },
        resolver: zodResolver(resumptionValidationSchema),
    })

    const handleUpdate = (values: ResumptionSchema) => {
        const { closing_date, resumption_date } = values

        const payload = {
            session_ends: closing_date,
            session_resumes: resumption_date,
        }

        mutate(payload, {
            onSuccess: () => {
                refetch()
                toastUtil(
                    'Academic Dates Updated',
                    'Academic dates is updated successfully',
                    'success',
                )
                // navigate('/results/settings/grade-point')
            },
            onError: (err) => {
                console.error(err)
                toastUtil('Error', 'Academic dates update failed', 'danger')
            },
        })
    }

    const renderInputField = (
        name: keyof ResumptionSchema,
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
        if (data) {
            setValue('closing_date', data.session_ends)
            setValue('resumption_date', data.session_resumes)
        }
    }, [data])

    return (
        <form className="" onSubmit={handleSubmit(handleUpdate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="pt-5 pb-10 px-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {renderInputField(
                            'closing_date',
                            'Closing Date',
                            'Enter Closing Date',
                        )}
                        {renderInputField(
                            'resumption_date',
                            'Resumption Date',
                            'Enter Resumption Date',
                        )}
                    </div>
                    <div className="w-full mt-[30px] flex justify-end">
                        <Button
                            variant="solid"
                            loading={isPending}
                            disabled={allLoading}
                            className="w-full md:w-auto min-w-[200px]"
                        >
                            Update Dates
                        </Button>
                    </div>
                </Card>
            </div>
        </form>
    )
}

export default ResumptionPage
