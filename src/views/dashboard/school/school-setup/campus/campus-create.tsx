import InputWithSkeleton from '@/components/my_components/InputWithSkeleton'
import { Container } from '@/components/shared'
import BottomStickyBar from '@/components/template/BottomStickyBar'
import { Button, Card, Input, Select } from '@/components/ui'
import classNames from '@/utils/classNames'
import { toastUtil } from '@/utils/toastUtil'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { TbArrowNarrowLeft, TbX } from 'react-icons/tb'
import { useNavigate } from 'react-router-dom'
import { CampusSchema, campusValidationSchema } from './util/schemas'
import { useCampuses } from './util/useCampuses'

const CampusCreatePage = () => {
    const navigate = useNavigate()
    const [imagePreview, setImagePreview] = useState<string>('')
    const fileInputRef = useRef<HTMLInputElement>(null)

    const {
        getCampuses: { refetch: refetchCampuses },
        postCampus: { mutate: mutatePostCampus, isPending: postCampusPending },
    } = useCampuses()

    const {
        control,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<CampusSchema>({
        defaultValues: {
            name: '',
            email: '',
            phoneno: '+234',
            address: '',
            state: '',
            image: '',
            campus_type: '',
            is_preschool: 'false',
        },
        resolver: zodResolver(campusValidationSchema),
    })

    const handleCreate = (values: CampusSchema) => {
        const payload = {
            ...values,
            is_preschool: values.is_preschool === 'true' ? 'true' : 'false',
        }

        mutatePostCampus(payload, {
            onSuccess: () => {
                // Refetch campus data to ensure fresh data when navigating back
                refetchCampuses()
                toastUtil(
                    'Campus Created',
                    'Campus created successfully',
                    'success',
                )
                navigate('/school/school-setup/campus')
            },
            //eslint-disable-next-line
            onError: (err: any) => {
                console.log({ err })
                const errorMessage =
                    err?.response?.data?.message ||
                    err?.message ||
                    'Campus creation failed'
                toastUtil('Campus Not Created', errorMessage, 'danger')
            },
        })
    }

    const convertToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.readAsDataURL(file)
            reader.onload = () => resolve(reader.result as string)
            reader.onerror = (error) => reject(error)
        })
    }

    const handleImageUpload = async (files: FileList | null) => {
        if (files && files[0]) {
            const file = files[0]
            try {
                const base64String = await convertToBase64(file)
                setValue('image', base64String)
                setImagePreview(URL.createObjectURL(file))
            } catch (error) {
                console.error('Error converting image to base64:', error)
                toastUtil(
                    'Image Upload Failed',
                    'Failed to process image',
                    'danger',
                )
            }
        }
    }

    const handleRemoveImage = () => {
        setValue('image', '')
        setImagePreview('')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const renderInputField = (
        name: keyof CampusSchema,
        label: string,
        placeholder: string,
        type: string = 'text',
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={postCampusPending}>
                        <Input
                            type={type}
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                field.onChange(e.target.value)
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

    const renderPhoneField = (
        name: keyof CampusSchema,
        label: string,
        placeholder: string,
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={postCampusPending}>
                        <Input
                            type="tel"
                            placeholder={placeholder}
                            value={field.value}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(e) => {
                                let value = e.target.value

                                // Allow empty value
                                if (value === '') {
                                    field.onChange('')
                                    return
                                }

                                // Ensure it always starts with +234 when not empty
                                if (!value.startsWith('+234')) {
                                    if (value.startsWith('234')) {
                                        value = '+' + value
                                    } else if (value.startsWith('0')) {
                                        value = '+234' + value.slice(1)
                                    } else {
                                        value = '+234' + value
                                    }
                                }

                                // Remove any non-digit characters except the + at the beginning
                                value = value.replace(/(?!^\+)[^\d]/g, '')

                                // Limit to +234 + 10 digits
                                if (value.length > 14) {
                                    value = value.slice(0, 14)
                                }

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

    const renderSelectField = (
        name: keyof CampusSchema,
        label: string,
        placeholder: string,
        options: { value: string; label: string }[],
    ) => (
        <Controller
            name={name}
            control={control}
            render={({ field }) => (
                <div className="flex flex-col space-y-3">
                    <p
                        className="whitespace-nowrap"
                        dangerouslySetInnerHTML={{
                            __html: label.replace(
                                /\*/g,
                                '<span class="text-red-500">*</span>',
                            ),
                        }}
                    ></p>
                    <InputWithSkeleton loading={postCampusPending}>
                        <Select
                            placeholder={placeholder}
                            value={options.find(
                                (option) => option.value === field.value,
                            )}
                            options={options}
                            className={classNames({
                                'ring ring-red-500 focus:ring focus:ring-red-500':
                                    errors[name],
                            })}
                            onChange={(selectedOption) => {
                                field.onChange(
                                    selectedOption ? selectedOption.value : '',
                                )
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

    // Campus type options
    const campusTypeOptions = [
        { value: 'Elementary', label: 'Elementary' },
        { value: 'College', label: 'College' },
    ]

    // Is Preschool options
    const isPreschoolOptions = [
        { value: 'false', label: 'No' },
        { value: 'true', label: 'Yes' },
    ]

    const handleBack = () => {
        navigate('/school/school-setup/campus')
    }

    return (
        <form className="" onSubmit={handleSubmit(handleCreate)}>
            <div className="min-h-[calc(80vh-80px)]">
                <Card className="">
                    <div className="space-y-8">
                        {/* Basic Information Section */}
                        <div>
                            <h3 className="text-lg font-bold mb-4">
                                Campus Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {renderInputField(
                                    'name',
                                    'Campus Name*',
                                    'Enter Campus Name',
                                )}
                                {renderInputField(
                                    'email',
                                    'Email*',
                                    'Enter Email Address',
                                    'email',
                                )}
                                {renderPhoneField(
                                    'phoneno',
                                    'Phone Number*',
                                    'Enter Phone Number (+234xxxxxxxxx)',
                                )}
                                {renderInputField(
                                    'state',
                                    'State*',
                                    'Enter State',
                                )}
                                {renderSelectField(
                                    'campus_type',
                                    'Campus Type',
                                    'Select Campus Type',
                                    campusTypeOptions,
                                )}
                                {renderSelectField(
                                    'is_preschool',
                                    'Is Preschool*',
                                    'Select Option',
                                    isPreschoolOptions,
                                )}
                            </div>
                            <div className="mt-5">
                                {renderInputField(
                                    'address',
                                    'Address*',
                                    'Enter Campus Address',
                                )}
                            </div>
                        </div>

                        {/* Profile Image Section */}
                        <div>
                            <h3 className="text-lg font-semibold mb-4">
                                Campus Image
                            </h3>
                            <div className="flex flex-col space-y-3">
                                <p className="whitespace-nowrap">
                                    Campus Image
                                </p>
                                <div className="flex flex-col space-y-[20px]">
                                    <div className="flex items-center space-x-4">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:cursor-pointer file:text-blue-900 hover:file:bg-blue-100"
                                            onChange={(e) =>
                                                handleImageUpload(
                                                    e.target.files,
                                                )
                                            }
                                        />
                                    </div>
                                    {imagePreview && (
                                        <div className="relative inline-block w-fit">
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="w-32 h-32 object-cover rounded-lg border"
                                            />
                                            <button
                                                type="button"
                                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full z-10 flex items-center justify-center w-6 h-6 hover:bg-red-600 transition-colors"
                                                onClick={handleRemoveImage}
                                            >
                                                <TbX size={14} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
            <BottomStickyBar>
                <Container>
                    <div className="flex items-center justify-between px-4 md:px-8">
                        <Button
                            className="ltr:mr-3 rtl:ml-3"
                            type="button"
                            variant="default"
                            icon={<TbArrowNarrowLeft />}
                            onClick={handleBack}
                        >
                            Back
                        </Button>
                        <div className="flex items-center">
                            <Button
                                variant="solid"
                                type="submit"
                                className="w-fit md:min-w-[200px]"
                                loading={postCampusPending}
                            >
                                Create
                            </Button>
                        </div>
                    </div>
                </Container>
            </BottomStickyBar>
        </form>
    )
}

export default CampusCreatePage
